// Ejercicio 23: find(), some() y every()


// find() y findIndex()

let productos = [
    {id: 1, nombre: "Laptop", precio: 800, stock: 5},
    {id: 2, nombre: "Mouse", precio: 25, stock: 50},
    {id: 3, nombre: "Teclado", precio: 60, stock: 0},
    {id: 4, nombre: "Monitor", precio: 300, stock: 8}
   ];
   // Encontrar producto por ID
   let laptop = productos.find(p => p.id === 1);
   console.log(laptop.nombre); // "Laptop"
   // Encontrar primer producto sin stock
   let sinStock = productos.find(p => p.stock === 0);
   console.log(sinStock.nombre); // "Teclado"
   // Encontrar posición
   let posicion = productos.findIndex(p => p.nombre === "Monitor");
   console.log(posicion); // 3

   
// some() y every()


// some(): ¿Alguno cumple la condición?
let hayCaros = productos.some(p => p.precio > 500);
console.log(hayCaros); // true (hay laptop de 800)
let hayBaratos = productos.some(p => p.precio < 30);
console.log(hayBaratos); // true (mouse de 25)
// every(): ¿Todos cumplen la condición?
let todosTienenStock = productos.every(p => p.stock > 0);
console.log(todosTienenStock); // false (teclado sin stock)
let todosPositivos = productos.every(p => p.precio > 0);
console.log(todosPositivos); // true

//Ejemplo Práctico: Validación de Carrito

function validarCarrito(carrito) {
  // Verificar que todos los productos estén disponibles
  let todosDisponibles = carrito.every((item) => {
    let producto = productos.find((p) => p.id === item.productId);
    return producto && producto.stock >= item.cantidad;
  });
  // Verificar que hay al menos un producto
  let tieneProductos = carrito.some((item) => item.cantidad > 0);
  return todosDisponibles && tieneProductos;
}
