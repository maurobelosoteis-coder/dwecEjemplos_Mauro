
const alumnosIniciales = [
    { nombre: 'Pedro Rodríguez', curso: 'DAW Superior', nota: 5, id: '101' },
    { nombre: 'Laura Jiménez', curso: 'DAM Superior', nota: 7, id: '102' },
    { nombre: 'María Álvarez', curso: 'ASIR Superior', nota: 9, id: '103' }
];

/**
 * Abre la ficha con el detalle del alumno
 * @param {object} alumno Datos del alumno 
 * @returns {null|true} null si error; true si abre la ficha
 */

/**
 * Abre la ficha del alumno dentro de un iframe.
 * @param {object} alumno Datos del alumno
 * @returns {null|true} null si hay error; true si abre la ficha
 */
function abrirFicha(alumno) {

    // Comprobamos que alumno sea un objeto válido
    if (typeof alumno !== 'object' || alumno === null) {
        return null;
    }

    // Construimos la URL con los datos del alumno
    const url = 'ficha-alumno.html?id=' + alumno.id +
                '&nombre=' + encodeURIComponent(alumno.nombre) +
                '&nota=' + alumno.nota;

    // Recuperamos el iframe y el contenedor
    const iframe = document.getElementById('frameFicha');
    const modal = document.getElementById('modalFicha');

    // Comprobamos que existan
    if (!iframe || !modal) {
        return null;
    }

    // Cargamos la ficha dentro del iframe
    iframe.src = url;

    // Mostramos el contenedor
    modal.style.display = 'block';

    return true;
}


/**
 * Inicializa la tabla de alumnos matriculados
 * con el array pasado como argumento
 * @param {Array<Object>} alumnos 
 */
function inicializarAlumnos(alumnos) {
    const tbody = document.querySelector('#tabla-alumnos tbody');

    // protección en caso de que no exista la tabla
    if (!tbody) {
        console.error('No se encontró el elemento #tabla-alumnos tbody');
        return;
    }

    // limpiar contenido previo (uso legítimo de innerHTML)
    tbody.innerHTML = '';

    // Se añade cada objeto como una fila a la tabla
    for (const alumno of alumnos) {
        const fila = document.createElement('tr');
        fila.dataset.alumnoId = alumno.id;

        // La fila tiene 4 celdas: nombre, curso, nota y acción
        const celdaNombre = document.createElement('td');
        celdaNombre.textContent = alumno.nombre;

        const celdaCurso = document.createElement('td');
        celdaCurso.textContent = alumno.curso;

        const celdaNota = document.createElement('td');
        celdaNota.textContent = alumno.nota;

        const celdaAccion = document.createElement('td');
        const botonAccion = document.createElement('button');
        celdaAccion.append(botonAccion);
        botonAccion.textContent = 'Ver ficha';
        // se asocia que, al hacer click en el boton, se ejecute la función abrirFicha
        botonAccion.addEventListener('click', () => {
            abrirFicha(alumno);
        });


        // Se añaden celdas a la fila
        fila.append(celdaNombre, celdaCurso, celdaNota, celdaAccion);

        // Se añade la fila a la tabla
        tbody.append(fila);
    }
}


/**
 * Actualiza la nota de un alumno en la tabla.
 * @param {string} idAlumno Identificador del alumno
 * @param {number} nuevaNota Nueva nota del alumno
 * @returns {null|true} null si hay algún error; true si actualiza
 */
function actualizarNotaEnTabla(idAlumno, nuevaNota) {

    // Comprobamos que los datos sean correctos
    if (typeof idAlumno !== 'string' ||
        typeof nuevaNota !== 'number') {
        return null;
    }

    // Buscamos la fila del alumno por su identificador
    const filas = document.querySelectorAll('#tabla-alumnos tbody tr');

    for (const fila of filas) {

        if (fila.dataset.alumnoId === idAlumno) {

            // La tercera celda contiene la nota
            fila.cells[2].textContent = nuevaNota;

            return true;
        }
    }

    // No se ha encontrado el alumno
    return null;
}


/**
 * Cierra el iframe y limpia su contenido.
 * @returns {void}
 */
function cerrarModal() {

    // Recuperamos el contenedor y el iframe
    const modal = document.getElementById('modalFicha');
    const iframe = document.getElementById('frameFicha');

    // Ocultamos el contenedor
    modal.style.display = 'none';

    // Vaciamos el iframe
    iframe.src = '';
}




inicializarAlumnos(alumnosIniciales);


/**
 * Escucha los mensajes recibidos desde la ficha del alumno.
 */
window.addEventListener('message', (evento) => {

    // Comprobamos que el origen sea correcto
    if (evento.origin !== 'http://127.0.0.1:5500') {
        return;
    }

    // Comprobamos el tipo de mensaje recibido
    if (evento.data.tipo === 'actualizarNota') {

        // Actualizamos la nota del alumno en la tabla
        actualizarNotaEnTabla(
            evento.data.idAlumno,
            evento.data.nota
        );
    }
});
