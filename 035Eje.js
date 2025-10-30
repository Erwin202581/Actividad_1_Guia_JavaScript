// Ejercicio 35: Web Workers - JavaScript en Paralelo

// mi-proyecto/
├── index.html
├── main.js
└── worker.js
Estructura de Archivos

// worker.js (El Trabajador)
// Este código se ejecuta en un hilo separado
self.addEventListener('message', function(e) {
 let {comando, datos} = e.data;

 if (comando === 'calcular_factorial') {
 let resultado = calcularFactorial(datos);

 // Enviar resultado de vuelta
 self.postMessage({
 comando: 'factorial_completo',
 resultado: resultado
 });
 }
});
function calcularFactorial(n) {
 console.log(`Worker: Calculando factorial de ${n}`);

 if (n <= 1) return 1;

 let resultado = 1;
 for (let i = 2; i <= n; i++) {
 resultado *= i;
 }

 return resultado;
}


//main.js (Hilo Principal)

// Crear worker
let worker = new Worker('worker.js');
// Escuchar mensajes del worker
worker.addEventListener('message', function(e) {
 let {comando, resultado} = e.data;

 if (comando === 'factorial_completo') {
 console.log('Factorial recibido:', resultado);
 document.getElementById('resultado').textContent = resultado;
 }
});
// Función para iniciar cálculo
function calcularEnWorker() {
 let numero = parseInt(document.getElementById('numero').value);

 console.log('Enviando trabajo al worker...');

 // Enviar tarea al worker
 worker.postMessage({
 comando: 'calcular_factorial',
 datos: numero
 });

 // La interfaz sigue respondiendo mientras calcula
 console.log('Interfaz libre para otras tareas');
}
// Ejemplo de tarea que funciona normal mientras el worker trabaja
setInterval(() => {
 document.getElementById('reloj').textContent = new Date().toLocaleTimeString();
}, 1000);


// index.html

<input type="number" id="numero" value="10" placeholder="Número para factorial">
<button onclick="calcularEnWorker()">Calcular Factorial</button>
<div id="resultado">Resultado aparecerá aquí</div>
<div id="reloj">Reloj funcionando</div>
<script src="main.js"></script>
