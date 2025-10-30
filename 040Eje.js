// Ejercicio 40: Testing - Probando tu Código

// Testing Manual Básico

// Función simple para probar
function calculadora(a, b, operacion) {
 switch (operacion) {
 case '+': return a + b;
 case '-': return a - b;
 case '*': return a * b;
 case '/':
 if (b === 0) throw new Error('División por cero');
 return a / b;
 default: throw new Error('Operación no válida');
 }
}
// Tests manuales
function probarCalculadora() {
 console.log('=== PROBANDO CALCULADORA ===');

 // Test de suma
 let resultado = calculadora(2, 3, '+');
 console.assert(resultado === 5, `Error: esperaba 5, obtuve ${resultado}`);
 console.log('✓ Suma funciona');

 // Test de resta
 resultado = calculadora(5, 2, '-');
 console.assert(resultado === 3, `Error: esperaba 3, obtuve ${resultado}`);
 console.log('✓ Resta funciona');

 // Test de multiplicación
 resultado = calculadora(4, 3, '*');
 console.assert(resultado === 12, `Error: esperaba 12, obtuve ${resultado}`);
 console.log('✓ Multiplicación funciona');

 // Test de división
 resultado = calculadora(10, 2, '/');
 console.assert(resultado === 5, `Error: esperaba 5, obtuve ${resultado}`);
 console.log('✓ División funciona');

 // Test de error - división por cero
 try {
 calculadora(5, 0, '/');
 console.error(' Debería haber lanzado error');
 } catch (e) {
 console.log('✓ División por cero maneja error correctamente');
 }

 console.log('=== TODOS LOS TESTS PASARON ===');
}
probarCalculadora();


// Framework Simple de Testing

// Mini framework de testing
class TestSuite {
 constructor(nombre) {
 this.nombre = nombre;
 this.tests = [];
 this.resultados = { pasaron: 0, fallaron: 0 };
 }
 test(descripcion, fn) {
 this.tests.push({ descripcion, fn });
 return this;
 }
 async ejecutar() {
 console.log(`\n=== ${this.nombre.toUpperCase()} ===`);
 for (let test of this.tests) {
 try {
 await test.fn();
 console.log(`✓ ${test.descripcion}`);
 this.resultados.pasaron++;
 } catch (error) {
 console.error(` ${test.descripcion}: ${error.message}`);
 this.resultados.fallaron++;
 }
 }
 this.mostrarResumen();
 }
 mostrarResumen() {
 let total = this.resultados.pasaron + this.resultados.fallaron;
 console.log(`\nResumen: ${this.resultados.pasaron}/${total} tests pasaron`);
 if (this.resultados.fallaron > 0) {
 console.log(`
1
Framework Simple de Testing
Mini-Proyecto: Lista de Tareas
C