// Ejercicio 25: Promesas - Manejo Elegante de Asincronía

// Crear una Promesa

function esperar(milisegundos) {
  return new Promise((resolve, reject) => {
    if (milisegundos < 0) {
      reject("Tiempo no puede ser negativo");
    } else {
      setTimeout(() => {
        resolve(`Esperé ${milisegundos}ms`);
      }, milisegundos);
    }
  });
}
// Usar la promesa
esperar(1000)
  .then((resultado) => {
    console.log(resultado); // "Esperé 1000ms"
  })
  .catch((error) => {
    console.log("Error:", error);
  });
   


// Encadenar Promesas

function simularPedido(plato) {
  return new Promise((resolve) => {
    let tiempo = Math.random() * 3000; // 0-3 segundos
    setTimeout(() => {
      resolve(`${plato} listo en ${Math.round(tiempo)}ms`);
    }, tiempo);
  });
}
simularPedido("Pizza")
  .then((resultado) => {
    console.log(resultado);
    return simularPedido("Bebida");
  })
  .then((resultado) => {
    console.log(resultado);
    return simularPedido("Postre");
  })
  .then((resultado) => {
    console.log(resultado);
    console.log("¡Comida completa!");
  });