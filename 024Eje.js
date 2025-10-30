// Ejercicio 24: Programación Asíncrona - setTimeout

// setTimeout() - Ejecutar Después

console.log("Inicio");
setTimeout(function() {
 console.log("Esto aparece después de 2 segundos");
}, 2000);
console.log("Fin");
// Orden de salida:
// "Inicio"
// "Fin"
// (2 segundos después) "Esto aparece después de 2
"segundos"


//setInterval() - Ejecutar Repetidamente

let contador = 0;
let intervalo = setInterval(function() {
 contador++;
 console.log("Tick:", contador);

 if (contador >= 5) {
 clearInterval(intervalo); // Detener
 console.log("¡Terminado!");
 }
}, 1000); // Cada segundo
// Salida: Tick: 1, Tick: 2, ..., ¡Terminado!



// Ejemplo Práctico: Cuenta Regresiva

function cuentaRegresiva(segundos) {
    console.log(`Cuenta regresiva desde ${segundos}:`);
    let intervalo = setInterval(function() {
    console.log(segundos);
    segundos--;
    if (segundos < 0) {
    clearInterval(intervalo);
    console.log("¡Tiempo!");
    }
    }, 1000);
   }
   cuentaRegresiva(5); // Cuenta de 5 a 0
   
 