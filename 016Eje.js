// Ejercicio 16: Trabajando con Fechas

//Crear y Mostrar Fechas

// Fecha actual
let ahora = new Date();
console.log(ahora); // Fecha y hora completa
// Fecha específica
let navidad = new Date(2024, 11, 25); // Año, mes (0-11), día
let cumpleanos = new Date("2024-07-15");
// Partes de la fecha
console.log(ahora.getFullYear()); // 2024
console.log(ahora.getMonth()); // 0-11 (enero = 0)
console.log(ahora.getDate()); // Día del mes
console.log(ahora.getDay()); // Día semana (0=domingo)


//Formatear Fechas

let fecha = new Date();
// Formato legible
let opciones = {
 year: 'numeric',
 month: 'long',
 day: 'numeric'
};
console.log(fecha.toLocaleDateString('es-ES', opciones));
// "15 de marzo de 2024"
// Solo la hora
console.log(fecha.toLocaleTimeString('es-ES'));
// "14:30:25"


//Ejemplo Práctico: Calcular Edad


function calcularEdad(fechaNacimiento) {
    let hoy = new Date();
    let nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    // Ajustar si no ha pasado el cumpleaños este año
    let mesActual = hoy.getMonth();
    let mesNacimiento = nacimiento.getMonth();
    if (mesActual < mesNacimiento ||
    (mesActual === mesNacimiento && hoy.getDate() < nacimiento.getDate())) {
    edad--;
    }
    return edad;
   }
   console.log(calcularEdad("1990-05-15")); // Edad actual