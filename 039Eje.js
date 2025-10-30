// Ejercicio 39: Performance y Optimización

// Midiendo Tiempos

// Performance.now() - más preciso que Date
function medirTiempo(fn, nombre = "Función") {
 let inicio = performance.now();

 let resultado = fn();

 let fin = performance.now();
 let duracion = fin - inicio;

 console.log(`${nombre} tomó ${duracion.toFixed(2)}ms`);
 return resultado;
}
// Ejemplo de uso
function operacionLenta() {
 let suma = 0;
 for (let i = 0; i < 1000000; i++) {
 suma += Math.random();
 }
 return suma;
}
medirTiempo(operacionLenta, "Operación con bucle");


// Debounce para Eventos Frecuentes

// Evitar ejecutar función demasiadas veces
function debounce(func, wait) {
 let timeout;
 return function executedFunction(...args) {
 let later = () => {
 clearTimeout(timeout);
 func(...args);
 };
 clearTimeout(timeout);
 timeout = setTimeout(later, wait);
 };
}
// Búsqueda que espera a que el usuario termine de escribir
let busquedaInput = document.getElementById('busqueda');
let buscarDebounced = debounce(function(query) {
 console.log('Buscando:', query);
 // Aquí iría la lógica de búsqueda
}, 300);
busquedaInput.addEventListener('input', (e) => {
 buscarDebounced(e.target.value);
})