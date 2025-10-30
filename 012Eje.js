//  Ejercicio 12: Eventos - Respondiendo a Acciones


//Eventos de Mouse

let boton = document.getElementById("miBoton");
// Click simple
boton.addEventListener("click", function () {
  alert("¡Click!");
});
// Doble click
boton.addEventListener("dblclick", function () {
  console.log("¡Doble click!");
});
// Mouse sobre el elemento
boton.addEventListener("mouseenter", function () {
  boton.style.backgroundColor = "yellow";
});

