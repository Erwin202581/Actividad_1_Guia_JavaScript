// Ejercicio 20: Template Literals - Strings Inteligentes

// Interpolación de Variables

let nombre = "María";
let edad = 28;
let ciudad = "Valencia";
// Forma antigua (concatenación)
let saludo1 = "Hola, soy " + nombre +
 ", tengo " + edad +
 " años y vivo en " + ciudad;
// Con template literals
let saludo2 = `Hola, soy ${nombre}, tengo ${edad} años y vivo en ${ciudad}`;
console.log(saludo2);
// "Hola, soy María, tengo 28 años y vivo en Valencia"


// Multilínea y Expresiones


let producto = "Laptop";
let precio = 899.99;
let descuento = 0.1;
// Texto multilínea con cálculos
let recibo = `
════════════════════════
 RECIBO DE VENTA
════════════════════════
Producto: ${producto}
Precio original: $${precio}
Descuento (${descuento * 100}%): $${(precio * descuento).toFixed(2)}
Precio final: $${(precio * (1 - descuento)).toFixed(2)}
════════════════════════
¡Gracias por su compra!
`;
console.log(recibo);