// Ejercicio 32: WeakMap y WeakSet

// WeakMap - Referencias Débiles

// WeakMap solo acepta objetos como claves
let metadatos = new WeakMap();
let elemento1 = {id: 1};
let elemento2 = {id: 2};
// Asociar metadatos a objetos
metadatos.set(elemento1, {
 fechaCreacion: new Date(),
 clicks: 0
});
metadatos.set(elemento2, {
 fechaCreacion: new Date(),
 clicks: 5
});
// Acceder a metadatos
console.log(metadatos.get(elemento1));
// Cuando elemento1 se elimina, sus metadatos también
elemento1 = null; // El recolector puede eliminar la entrada

//Caso de Uso: Datos Privados

// Simular propiedades privadas con WeakMap
let datosPrivados = new WeakMap();
class CuentaBancaria {
 constructor(titular, saldoInicial) {
 this.titular = titular;

 // Datos privados
 datosPrivados.set(this, {
 saldo: saldoInicial,
 pin: Math.floor(Math.random() * 10000)
 });
 }

 depositar(cantidad) {
 let datos = datosPrivados.get(this);
 datos.saldo += cantidad;
 return datos.saldo;
 }

 getSaldo(pinIntroducido) {
 let datos = datosPrivados.get(this);
 if (pinIntroducido === datos.pin) {
 return datos.saldo;
 } else {
 throw new Error("PIN incorrecto");
 }
 }
}
let cuenta = new CuentaBancaria("Ana", 1000);
console.log(cuenta.depositar(500)); // 1500
// console.log(cuenta.getSaldo(1234)); // Error si PIN incorrecto