// Ejercicio 28: Módulos ES6 - Organizando Código

// Exportar funciones individuales
export function saludar(nombre) {
 return `¡Hola, ${nombre}!`;
}
export function formatearFecha(fecha) {
 return fecha.toLocaleDateString('es-ES');
}
// Exportar constantes
export const PI = 3.14159;
export const COLORES = {
 primario: '#007bff',
 secundario: '#6c757d'
};
// Exportar por defecto
export default function despedir(nombre) {
 return `¡Adiós, ${nombre}!`;
}



//main.js (Importar)

// Importar funciones específicas
import { saludar, formatearFecha, PI } from './utils.js';
// Importar todo como objeto
import * as Utils from './utils.js';
// Importar exportación por defecto
import despedir from './utils.js';
// Usar las funciones importadas
console.log(saludar("María"));
console.log(formatearFecha(new Date()));
console.log("PI =", PI);
// Con alias
console.log(Utils.COLORES.primario);
console.log(despedir("Carlos"));
