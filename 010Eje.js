//Ejercicio 10: Objetos - Información Estructurada

//Crear Objetos

let persona = {
    nombre: "Ana",
    edad: 28,
    profesion: "Doctora",
    esActiva: true
   };
   console.log(persona.nombre); // "Ana"
   console.log(persona["edad"]); // 28
   


//   Modificar Objetos

// Cambiar valores existentes
persona.edad = 29;
// Agregar nuevas propiedades
persona.ciudad = "Madrid";
// Eliminar propiedades
delete persona.esActiva;

//Métodos en Objetos

let calculadora = {
    sumar: function(a, b) {
    return a + b;
    },
    multiplicar: (a, b) => a * b
   };
   console.log(calculadora.sumar(2, 3)); // 5
   