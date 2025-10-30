// Ejercicio 33: Generators - Funciones que se Pausan

// Generator Básico


// Función generator (nota el asterisco)
function* contarHasta(limite) {
 let i = 1;
 while (i <= limite) {
 yield i; // Pausa y devuelve valor
 i++;
 }
 return "¡Terminado!";
}
// Usar el generator
let contador = contarHasta(3);
console.log(contador.next()); // {value: 1, done: false}
console.log(contador.next()); // {value: 2, done: false}
console.log(contador.next()); // {value: 3, done: false}
console.log(contador.next()); // {value: "¡Terminado!",
done: true}


//Generator Infinito

function* fibonacci() {
    let a = 0, b = 1;
    while (true) {
    yield a;
    [a, b] = [b, a + b]; // Intercambio elegante
    }
   }
   // Tomar solo los primeros 10 números
   let fib = fibonacci();
   let primeros10 = [];
   for (let i = 0; i < 10; i++) {
    primeros10.push(fib.next().value);
   }
   console.log(primeros10); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

   //Generator con Datos de Entrada

   function* calculadora() {
    let resultado = 0;
    while (true) {
    let operacion = yield resultado;
    if (operacion) {
    let [operador, numero] = operacion.split(' ');
    numero = parseFloat(numero);
    switch (operador) {
    case '+': resultado += numero; break;
    case '-': resultado -= numero; break;
    case '*': resultado *= numero; break;
    case '/': resultado /= numero; break;
    }
    }
    }
   }
   let calc = calculadora();
   console.log(calc.next()); // {value: 0, done: false}
   console.log(calc.next('+ 5')); // {value: 5, done: false}
   console.log(calc.next('* 3')); // {value: 15, done: false}
   console.log(calc.next('- 2')); // {value: 13, done: false}