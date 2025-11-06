const Guardar = document.getElementById('guardar');
const BorrarTodo = document.getElementById('borrarTodo');
const Notas = document.getElementById('notas');

let notaEditando = null;

Guardar.addEventListener('click', guardarNota);
BorrarTodo.addEventListener('click', borrarTodasLasNotas);

function obtenerNotas() {
    const notas = localStorage.getItem('notas');
    return notas ? JSON.parse(notas) : [];
}

function guardarEnLocalStorage(notas) {
    localStorage.setItem('notas', JSON.stringify(notas));
}

function guardarNota() {
    const tituloTexto = titulo.value.trim();
    const contenidoTexto = contenido.value.trim();
    
    if (tituloTexto === '' || contenidoTexto === '') {
        alert('Completar los espacios vacios');
        return;
    }
    
    const notas = obtenerNotas();
    
    if (notaEditando !== null) {
        notas[notaEditando] = {
            titulo: tituloTexto,
            contenido: contenidoTexto,
        };
        notaEditando = null;
        Guardar.textContent = 'Guardar Nota';
        Guardar.className = 'btn btn-success';
    } else 
        {
        const nuevaNota = {
            titulo: tituloTexto,
            contenido: contenidoTexto,
        };
        notas.push(nuevaNota);
    }
    
    guardarEnLocalStorage(notas);
    limpiarFormulario();
    mostrarNotas();
}

function mostrarNotas() {
    const notas = obtenerNotas();
    Notas.innerHTML = '';
    
    notas.forEach((nota, index) => {
        const colDiv = document.createElement('div');
        colDiv.className = 'col-md-4 mb-3';
        
        colDiv.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${nota.titulo}</h5>
                    <p class="card-text">${nota.contenido}</p>
                    <button class="btn btn-primary btn-sm" onclick="editarNota(${index})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarNota(${index})">Eliminar</button>
                </div>
            </div>
        `;
        
        Notas.appendChild(colDiv);
    });
}

function eliminarNota(index) {
    if (confirm('¿Eliminar nota?')) {
        const notas = obtenerNotas();
        notas.splice(index, 1);
        guardarEnLocalStorage(notas);
        mostrarNotas();
    }
}

function editarNota(index) {
    const notas = obtenerNotas();
    const nota = notas[index];
    
    titulo.value = nota.titulo;
    contenido.value = nota.contenido;
    notaEditando = index;
    
    Guardar.textContent = 'Actualizar Nota';
}

function borrarTodasLasNotas() {
    if (confirm('¿Estás seguro de eliminar TODAS las notas?')) {
        localStorage.removeItem('notas');
        mostrarNotas();
    }
}

function limpiarFormulario() {
    titulo.value = '';
    contenido.value = '';
}

function cargarNotas() {
    mostrarNotas();
}