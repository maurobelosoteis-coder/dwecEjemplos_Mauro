
// Lee los datos del alumno desde la URL
const params = new URLSearchParams(window.location.search);

const idAlumno = params.get("id");
const nombreAlumno = params.get("nombre") || "Alumno desconocido";
const notaAlumno = params.get("nota") || "0";

// Rellenamos los campos de la ficha
document.getElementById("nombreAlumno").value = nombreAlumno;
document.getElementById("notaAlumno").value = Number(notaAlumno);

/**
 * Comprueba que la nota sea válida.
 * @returns {void}
 */

function guardarNota() {

    // Recuperamos la nota introducida
    const nota = document.getElementById("notaAlumno").value;

    // Recuperamos el elemento del mensaje
    const mensaje = document.getElementById("mensajeEstado");

    // Comprobamos que la nota sea válida
    if (nota.trim() === "" || isNaN(Number(nota)) ||
        Number(nota) < 0 || Number(nota) > 10) {

        mensaje.textContent = "Introduce una nota válida (0-10).";
        mensaje.style.color = "red";

        return;
    }

    // Comprobamos que exista una ventana de origen
    if (!window.opener) {

        mensaje.textContent = "Esta ficha se abrió sin ventana de origen.";
        mensaje.style.color = "red";

        return;
    }

    // Creamos el objeto que vamos a enviar
    const mensajeNota = {
        tipo: "actualizarNota",
        idAlumno: idAlumno,
        nota: Number(nota)
    };

    // Enviamos el mensaje a la ventana principal
    window.opener.postMessage(
        mensajeNota,
        "http://127.0.0.1:5500"
    );

    // Mostramos el mensaje de confirmación
    mensaje.textContent = "Nota enviada correctamente.";
    mensaje.style.color = "green";
}

