// Repaso UD3 · Versión A: Biblioteca del instituto
// Completa cada función donde pone «TODO».
// Debajo de cada ejercicio hay console.log con el resultado esperado en un comentario:
// recarga la página y compara lo que sale en la consola (F12) con el comentario.

// Función auxiliar para ver la lista en la consola (no hace falta tocarla)
const textosLibros = () => [...document.querySelectorAll("#libros li")].map((li) => li.textContent);

// ================= Math =================

// 1. Devuelve cuántas páginas hay que leer cada día para terminar a tiempo (número entero, redondeando hacia arriba).
function paginasPorDia(paginas, dias) {
  return Math.ceil(paginas / dias);
}
// Resultados esperados (1):
console.log(paginasPorDia(350, 15)); // 24
console.log(paginasPorDia(300, 15)); // 20

// ================= String =================

// 2. Devuelve las 5 primeras letras del título, sin espacios y en mayúsculas, un guion y el año.
function codigoLibro(titulo, anio) {
  let codigo = titulo.replaceAll(" ", "").toUpperCase().slice(0, 5);

  return codigo + "-" + anio;
}
// Resultados esperados (2):
console.log(codigoLibro("El Quijote", 1605)); // "ELQUI-1605"
console.log(codigoLibro("Rimas", 1871)); // "RIMAS-1871"

// ================= Date =================

// 3. Devuelve el trimestre del año (1 a 4) en el que cae la fecha.
function trimestre(fecha) {
   return Math.floor(fecha.getMonth() / 3) + 1;
}
// Resultados esperados (3):
console.log(trimestre(new Date(2026, 1, 14))); // 1
console.log(trimestre(new Date(2026, 3, 1))); // 2
console.log(trimestre(new Date(2026, 11, 16))); // 4

// ================= Expresiones regulares =================

// 4. Indica si es una signatura válida: 3 letras mayúsculas, un guion y 3 cifras, nada más.
function esSignatura(texto) {
  const patron = /^[A-Z]{3}-[0-9]{3}$/;
  return patron.test(texto);
}
// Resultados esperados (4):
console.log(esSignatura("INF-004")); // true
console.log(esSignatura("IN-004")); // false
console.log(esSignatura("inf-004")); // false
console.log(esSignatura("INF-0045")); // false

// ================= DOM: selección =================

// 5. Devuelve un array con los géneros (data-genero) de los libros, sin repetir, en el orden en que aparecen.
function generosDistintos() {
  const libros = document.querySelectorAll("#libros li");
  const generos = [];

  libros.forEach((libro) =>{
    const genero = libro.dataset.genero;

    if(!generos.includes(genero)){
      generos.push(genero);
    }
  });
  return generos;
}
// Resultados esperados (5):
console.log(generosDistintos()); // ["novela", "teatro", "poesia"]

// 6. Devuelve cuántos libros tienen ese data-genero.
function contarGenero(genero) {
  const libros = document.querySelectorAll("#libros li");
  let contador = 0;

  libros.forEach((libro) => {
    if(libro.dataset.genero === genero){
      contador++;
    }
  });
  return contador;
}
// Resultados esperados (6):
console.log(contarGenero("novela")); // 2
console.log(contarGenero("poesia")); // 1
console.log(contarGenero("ensayo")); // 0

// ================= DOM: crear =================

// 7. Crea un <li> con el título y su data-genero y lo mete en #libros en orden alfabético: delante del primer libro cuyo título vaya después. Si no hay ninguno, al final.
function anadirLibroOrdenado(titulo, genero) {
  const lista = document.getElementById("libros");

  const nuevoLibro = document.createElement("li");
  nuevoLibro.textContent = titulo;
  nuevoLibro.dataset.genero = genero;

  const libros = lista.querySelectorAll("li");
  for(const libro of libros){
    if(titulo.localeCompare(libro.textContent) < 0){
      lista.insertBefore(nuevoLibro, libro);
      return;
    }
  }
  lista.appendChild(nuevoLibro);
}
// Resultados esperados (7):
anadirLibroOrdenado("Bodas de sangre", "teatro");
anadirLibroOrdenado("Marianela", "novela");
anadirLibroOrdenado("Yerma", "teatro");
console.log(textosLibros()); // ["Bodas de sangre", "El Quijote", "La Regenta", "Luces de bohemia", "Marianela", "Rimas", "Yerma"]

// 8. Recibe un objeto { titulo, autor, anio, prestado } y añade a #fichas un <article class="ficha"> con un <h3> (título), un <p> («autor (año)») y, solo si está prestado, un <span> con el texto «Prestado». Devuelve el artículo.
function crearFicha(libro){
    const articulo = document.createElement("article");
    articulo.className = "ficha";

    const titulo = document.createElement("h3");
    titulo.textContent = libro.titulo;

    const autor = document.createElement("p");
    autor.textContent = libro.autor + " (" + libro.anio + ")";

    articulo.appendChild(titulo);
    articulo.appendChild(autor);

    if (libro.prestado){
        const prestado = document.createElement("span");
        prestado.textContent = "Prestado";

        articulo.appendChild(prestado);
    }

    document.getElementById("fichas").appendChild(articulo);
    return articulo;
}

// Resultados esperados (8):
crearFicha({ titulo: "Rimas", autor: "Bécquer", anio: 1871, prestado: true });
crearFicha({ titulo: "Marianela", autor: "Galdós", anio: 1878, prestado: false });
console.log(document.querySelectorAll("#fichas .ficha").length); // 2
console.log(document.querySelectorAll("#fichas span").length); // 1
console.log(document.getElementById("fichas").textContent); // "RimasBécquer (1871)PrestadoMarianelaGaldós (1878)"

// ================= Persistencia =================

// 9. leerFavoritos devuelve el array guardado con la clave favoritos ([] si no hay nada). guardarFavorito añade el título a ese array, sin repetirlo, lo guarda y devuelve cuántos hay.
function leerFavoritos() {
  const favoritos = localStorage.getItem("favoritos");

  if(favoritos === null){
    return [];
  }

  return JSON.parse(favoritos);
  
}
function guardarFavorito(titulo) {
  const favoritos = leerFavoritos();

  if(!favoritos.includes(titulo)){
    favoritos.push(titulo);
  }

  localStorage.setItem("favoritos", JSON.stringify(favoritos));

  return favoritos.length;
}
// Resultados esperados (9):
localStorage.removeItem("favoritos"); // empezamos sin favoritos
console.log(leerFavoritos()); // []
console.log(guardarFavorito("Rimas")); // 1
console.log(guardarFavorito("Rimas")); // 1
console.log(guardarFavorito("La Regenta")); // 2
console.log(leerFavoritos()); // ["Rimas", "La Regenta"]

// 10. Guarda en sessionStorage (clave busquedas) las 3 últimas búsquedas de la sesión, sin espacios en los extremos. ultimasBusquedas devuelve ese array ([] si no hay).
function ultimasBusquedas() {
  const busquedas = sessionStorage.getItem("busquedas");

  if(busquedas === null){
    return [];
  }

  return JSON.parse(busquedas);
}
function anotarBusqueda(texto) {
  const busquedas = ultimasBusquedas();

  busquedas.push(texto.trim());

  if(busquedas.length > 3){
    busquedas.shift();
  }

  sessionStorage.setItem("busquedas", JSON.stringify(busquedas));
}
// Resultados esperados (10):
sessionStorage.removeItem("busquedas"); // empezamos sin búsquedas
console.log(ultimasBusquedas()); // []
anotarBusqueda("quijote");
anotarBusqueda("  rimas ");
anotarBusqueda("regenta");
anotarBusqueda("bohemia");
console.log(ultimasBusquedas()); // ["rimas", "regenta", "bohemia"]

// 11. guardarIdioma guarda la cookie idioma durante 30 días. idiomaGuardado devuelve su valor, o "gl" si no existe.
function guardarIdioma(idioma){
    document.cookie = `idioma=${encodeURIComponent(idioma)}; max-age=${30 * 24 * 60 * 60}; path=/`;
}

function idiomaGuardado(){
    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("idioma=")){
            return decodeURIComponent(cookie.substring("idioma=".length));
        }
    }
    return "gl";
}
document.cookie = "idioma=; max-age=0; path=/";
console.log(idiomaGuardado()); // "gl"
guardarIdioma("es");
console.log(idiomaGuardado()); // "es"


// ================= BOM: iframes =================

// 12. La página tiene un <iframe id="visor"> que carga ficha.html (del mismo sitio). Escribe el título en el #titulo y el autor en el #autor de la página del iframe.
function mostrarEnVisor(titulo, autor) {
  const visor = document.getElementById("visor");

  const documento = visor.contentDocument;

  documento.getElementById("titulo").textContent = titulo;
  documento.getElementById("autor").textContent = autor;
}
// Resultados esperados (12):
window.addEventListener("load", () => {  // espera a que el iframe haya cargado
  mostrarEnVisor("Rimas", "Gustavo Adolfo Bécquer");
  console.log(document.getElementById("visor").contentDocument.getElementById("titulo").textContent); // "Rimas"
  console.log(document.getElementById("visor").contentDocument.getElementById("autor").textContent); // "Gustavo Adolfo Bécquer"
});
