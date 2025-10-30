// Ejercicio 21: Spread Operator - Expandiendo Datos

//Con Arrays
let frutas = ["manzana", "banana"];
let verduras = ["zanahoria", "brócoli"];
// Combinar arrays
let comida = [...frutas, ...verduras];
console.log(comida);
// ["manzana", "banana", "zanahoria", "brócoli"]
// Copiar array
let frutasCopia = [...frutas];
frutasCopia.push("naranja"); // No afecta el original
// Pasar como argumentos
function sumar(a, b, c) {
 return a + b + c;
}
let numeros = [1, 2, 3];
console.log(sumar(...numeros)); // 6


// Con Objetos

let persona = {
    nombre: "Ana",
    edad: 25
   };
   let trabajo = {
    empresa: "TechCorp",
    puesto: "Desarrolladora"
   };
   // Combinar objetos
   let perfilCompleto = {
    ...persona,
    ...trabajo,
    activo: true
   };
   console.log(perfilCompleto);
   // {nombre: "Ana", edad: 25, empresa: "TechCorp",
   puesto: "Desarrolladora", activo: true}


//En Funciones (Rest)

// Rest: recoger múltiples argumentos
function sumarTodos(...numeros) {
 return numeros.reduce((total, n) => total + n, 0);
}
console.log(sumarTodos(1, 2, 3, 4, 5)); // 15
console.log(sumarTodos(10, 20)); // 30
// Primer argumento separado
function saludarGrupo(saludo, ...nombres) {
 return nombres.map(nombre => `${saludo},
${nombre}!`);
}
console.log(saludarGrupo("Hola", "Ana", "Carlos",
"María"));
// ["Hola, Ana!", "Hola, Carlos!", "Hola, María!"]