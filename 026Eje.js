// Ejercicio 26: Async/Await - Promesas Más Elegantes


// Sintaxis Básica

// Función asíncrona
async function hacerPedido() {
 try {
 console.log("Haciendo pedido...");

 let pizza = await simularPedido("Pizza");
 console.log(pizza);

 let bebida = await simularPedido("Bebida");
 console.log(bebida);

 let postre = await simularPedido("Postre");
 console.log(postre);

 console.log("¡Todo listo!");

 } catch (error) {
 console.log("Error en el pedido:", error);
 }
}
hacerPedido();
