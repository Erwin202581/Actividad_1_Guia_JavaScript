// Ejercicio 29: Clases - Programación Orientada a Objetos
// Clase Básica

class Persona {
    // Constructor - se ejecuta al crear una instancia
    constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
    }
   
    // Métodos - funciones dentro de la clase
    saludar() {
    return `Hola, soy ${this.nombre} y tengo
   ${this.edad} años`;
    }
   
    cumplirAños() {
    this.edad++;
    return `¡Ahora tengo ${this.edad} años!`;
    }
   }
   // Crear instancias (objetos)
   let persona1 = new Persona("Ana", 25);
   let persona2 = new Persona("Carlos", 30);
   console.log(persona1.saludar()); // "Hola, soy Ana y
   tengo 25 años"
   console.log(persona2.cumplirAños()); // "¡Ahora"
   tengo 31 años!"




// Herencia - Clases que Extienden


class Empleado extends Persona {
    constructor(nombre, edad, puesto, salario) {
    super(nombre, edad); // Llamar constructor
   padre
    this.puesto = puesto;
    this.salario = salario;
    }
   
    // Método específico de Empleado
    trabajar() {
    return `${this.nombre} está trabajando como
   ${this.puesto}`;
    }
   
    // Sobrescribir método del padre
    saludar() {
    return `${super.saludar()}, trabajo como
   ${this.puesto}`;
    }
   }
   let empleado = new Empleado("María", 28,
   "Desarrolladora", 50000);
   console.log(empleado.saludar());
   // "Hola, soy María y tengo 28 años, trabajo como
   Desarrolladora"
   console.log(empleado.trabajar());
   // "María está trabajando como Desarrolladora"

   



//Métodos Estáticos y Getters/Setters


class Matematicas {
    // Método estático - se llama en la clase, no en
   instancias
    static suma(a, b) {
    return a + b;
    }
    static PI = 3.14159;
   }
   class Rectangulo {
    constructor(ancho, alto) {
    this._ancho = ancho;
    this._alto = alto;
    }
    // Getter - acceder como propiedad
    get area() {
    return this._ancho * this._alto;
    }
    // Setter - asignar como propiedad
    set ancho(valor) {
    if (valor > 0) {
    this._ancho = valor;
    }
    }
   }
   console.log(Matematicas.suma(5, 3)); // 8
   let rect = new Rectangulo(5, 3);
   console.log(rect.area); // 15
   rect.ancho = 10;
   console.log(rect.area); // 30
   

