// Ejercicio 19: Destructuring - Extrayendo Datos


// Arrays

// Array tradicional
let colores = ["rojo", "verde", "azul"];
let primero = colores[0];
let segundo = colores[1];

// Con destructuring
let [primero, segundo, tercero] = colores;
console.log(primero); // "rojo"
console.log(segundo); // "verde"
// Saltar elementos
let [, , ultimo] = colores;
console.log(ultimo); // "azul"


// Objetos

// Objeto tradicional
let persona = {
 nombre: "Carlos",
 edad: 30,
 ciudad: "Madrid"
};
let nombre = persona.nombre;
let edad = persona.edad;
// Con destructuring
let {nombre, edad, ciudad} = persona;
console.log(nombre); // "Carlos"
console.log(edad); // 30
// Con nombres diferentes
let {nombre: nombreCompleto} = persona;
console.log(nombreCompleto); // "Carlos"


// En Funciones

// Parámetros destructurados
function presentar({nombre, edad, ciudad}) {
 return `Soy ${nombre}, tengo ${edad} años y vivo
en ${ciudad}`;
}
let usuario = {
 nombre: "Ana",
 edad: 25,
 ciudad: "Barcelona"
};
console.log(presentar(usuario));
// "Soy Ana, tengo 25 años y vivo en Barcelona"
