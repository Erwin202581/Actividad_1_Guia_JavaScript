//Ejercicio 11: Interactuando con el DOM


// Seleccionar elementos
let titulo = document.getElementById("titulo");
let boton = document.getElementById("boton");
let mensaje = document.getElementById("mensaje");
// Cambiar contenido
titulo.textContent = "¡JavaScript funciona!";
// Agregar evento al botón
boton.addEventListener("click", function() {
 mensaje.textContent = "¡Hiciste click!";
});

