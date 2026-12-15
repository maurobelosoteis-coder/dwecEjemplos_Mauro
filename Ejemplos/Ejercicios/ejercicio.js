//Ejercicio 1
function obtenerResumenNotas(notas){
    const max = Math.max(...notas);
    const min = Math.min(...notas);
    const suma = notas.reduce((acc, nota) => acc + nota, 0);
    const media = Math.round((suma / notas.length) * 100) / 100;

    return { max, min, media };
}

console.log(obtenerResumenNotas([7.25, 4.5, 9, 6]));

//Ejercicio 2
function calcularDistancia(x1, y1, x2, y2){
    const distancia = Math.hypot(x2 - x1, y2 -y1);
    return Math.round(distancia * 100) / 100;
}

function obtenerTiendaMasCercana(tiendas, x, y){
    let mejorTienda = null;
    let menorDistancia = Infinity;

    for(const tienda of tiendas){
        const dist = calcularDistancia(tienda.x, tienda.y, x, y);
        if(dist < menorDistancia){
            menorDistancia = dist;
            mejorTienda = tienda.nombre;
        }
    }
    return `${mejorTienda} /${menorDistancia} km`
}

console.log(calcularDistancia(0, 0, 3, 4)); // 5
const tiendas = [
  { nombre: "Centro", x: 2, y: 3 },
  { nombre: "Teis", x: 6, y: 1 }
];
console.log(obtenerTiendaMasCercana(tiendas, 5, 2)); // "Teis (1.41 km)"

//Ejercicio 3
function crearSlug(titulo){
    return titulo
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .join("-");
}

console.log(crearSlug("  Arrow   Functions en JavaScript  "));
// "arrow-functions-en-javascript"

//Ejercicio 4
function ocultarEmail(email){
    const limpio = email.trim().toLowerCase();
    if(!limpio.includes("@")) return null;

    const [usuario, dominio] = limpio.split("@");
    if(!usuario || !dominio) return null;

    const visibles = usuario.slice(0,2);
    const ocultos = "*".repeat(Math.max(0, usuario.length - 2));

    return `${visibles}${ocultos}@${dominio}`
}

console.log(ocultarEmail(" Ana. Garcia@IESTeis.es")); // "an********@iesteis.es"
console.log(ocultarEmail("sin-arroba")); // null

//Ejercicio 5
function sumarDias(fecha, dias){
    const copia = new Date(fecha.getTime());
    copia.setDate(copia.getDate() + dias);

    const dia = String(copia.getDate()).padStart(2, "0");
    const mes = String(copia.getMonth() + 1).padStart(2, "0");
    const anio = copia.getFullYear();

    return `${dia}/${mes}/${anio}`
}

const hoy = new Date(2026, 9, 21);
console.log(sumarDias(hoy, 15)); // "05/11/2026"
console.log(sumarDias(hoy, 72)); // "01/01/2027"

//Ejercicio 6
function obtenerInfoCumpleanos(nacimiento, hoy) {
  const esHoy =
    nacimiento.getMonth() === hoy.getMonth() &&
    nacimiento.getDate() === hoy.getDate();

  if (esHoy) {
    const edad = hoy.getFullYear() - nacimiento.getFullYear();
    return `¡Hoy es tu cumpleaños! Cumples ${edad} años`;
  }

  const hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  let proximo = new Date(
    hoy.getFullYear(),
    nacimiento.getMonth(),
    nacimiento.getDate()
  );

  if (proximo < hoySinHora) {
    proximo = new Date(
      hoy.getFullYear() + 1,
      nacimiento.getMonth(),
      nacimiento.getDate()
    );
  }

  const diasSemana = [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado"
  ];
  const diaSemana = diasSemana[proximo.getDay()];
  const fechaFormateada = `${proximo.getDate()}/${proximo.getMonth() + 1}/${proximo.getFullYear()}`;
  const msPorDia = 1000 * 60 * 60 * 24;
  const faltanDias = Math.round((proximo - hoySinHora) / msPorDia);

  return `El ${diaSemana} ${fechaFormateada}: faltan ${faltanDias} días`;
}

// Pruebas
const hoyCumple = new Date(2026, 9, 23);
console.log(obtenerInfoCumpleanos(new Date(2008, 2, 4), hoyCumple));
// "El jueves 4/3/2027: faltan 132 días"
console.log(obtenerInfoCumpleanos(new Date(2005, 9, 23), hoyCumple));
// "¡Hoy es tu cumpleaños! Cumples 21 años"

//Ejercicio 7
const validarMatricula = /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/;
const buscarMatriculas = /\b\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}\b/g;

// Pruebas
console.log(validarMatricula.test("1234BCD")); // true
console.log(validarMatricula.test("1234ABC")); // false
console.log("Aparcados: 1234BCD, 5678FGH y 9012XYZ".match(buscarMatriculas));
// ["1234BCD", "5678FGH", "9012XYZ"]

//Ejercicio 8
function formatearTelefono(texto) {
  let digitos = texto.replace(/\D/g, "");

  if (digitos.length === 11 && digitos.startsWith("34")) {
    digitos = digitos.slice(2);
  }

  if (!/^[6789]\d{8}$/.test(digitos)) {
    return null;
  }

  return digitos.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
}

// Pruebas
console.log(formatearTelefono("+34 611-12-34-56")); // "611 12 34 56"
console.log(formatearTelefono("12345")); // null

//Ejercicio 9
function evaluarContraseña(contraseña, hoy) {
  let tipos = 0;
  if (/[a-z]/.test(contraseña)) tipos++;
  if (/[A-Z]/.test(contraseña)) tipos++;
  if (/\d/.test(contraseña)) tipos++;
  if (/[^a-zA-Z0-9]/.test(contraseña)) tipos++;

  const puntos = Math.min(100, tipos * 20 + contraseña.length * 2);

  let nivel = "DÉBIL";
  if (puntos >= 80) {
    nivel = "FUERTE";
  } else if (puntos >= 50) {
    nivel = "MEDIA";
  }

  const caducidad = new Date(hoy.getTime());
  caducidad.setDate(caducidad.getDate() + 90);
  const fechaCaducidad = `${caducidad.getDate()}/${caducidad.getMonth() + 1}/${caducidad.getFullYear()}`;

  return `${nivel} (${puntos}/100), caduca el ${fechaCaducidad}`;
}

// Pruebas
const hoyPwd = new Date(2026, 9, 21);
console.log(evaluarContraseña("dwec2026", hoyPwd));
// "MEDIA (56/100), caduca el 19/1/2027"
console.log(evaluarContraseña("Dwec#2026!", hoyPwd));
// "FUERTE (100/100), caduca el 19/1/2027"