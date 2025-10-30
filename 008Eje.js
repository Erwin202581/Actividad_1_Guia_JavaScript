//Ejercicio 8: Funciones - Creando Herramientas Reutilizables

//Función Básica

// Definir la función
function saludar() {
 console.log("¡Hola, mundo!");
}
// Usar la función
saludar(); // ¡Hola, mundo!


//Función con Parámetros

// Función que recibe datos
function saludarPersona(nombre) {
 console.log("¡Hola, " + nombre + "!");
}
// Usar con diferentes nombres
saludarPersona("María"); // ¡Hola, María!
saludarPersona("Carlos"); // ¡Hola, Carlos!


//Función que Devuelve Valor

// Función que calcula y devuelve
function sumar(a, b) {
 return a + b;
}
// Usar el resultado
let resultado = sumar(5, 3);
console.log(resultado); // 8
