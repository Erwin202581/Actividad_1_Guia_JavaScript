// Ejercicio 31: Map y Set - Estructuras de Datos Avanzadas

// Map - Diccionario Avanzado

// Crear Map
let usuarios = new Map();
// Agregar datos (clave puede ser cualquier tipo)
usuarios.set(1, {nombre: "Ana", edad: 25});
usuarios.set("admin", {nombre: "Carlos", rol:
"administrador"});
usuarios.set(true, {nombre: "Sistema", activo: true});
// Obtener datos
console.log(usuarios.get(1)); // {nombre: "Ana",
edad: 25}
console.log(usuarios.get("admin")); // {nombre:
"Carlos", rol: "administrador"}
// Verificar existencia
console.log(usuarios.has(1)); // true
console.log(usuarios.size); // 3
// Iterar sobre Map
usuarios.forEach((valor, clave) => {
 console.log(`${clave}: ${valor.nombre}`);
});
// Eliminar
usuarios.delete(true);
console.log(usuarios.size); // 2


//Set - Colección Única


// Crear Set
let colores = new Set();
// Agregar elementos
colores.add("rojo");
colores.add("azul");
colores.add("verde");
colores.add("rojo"); // ¡No se agrega! Ya existe
console.log(colores.size); // 3 (no 4)
// Verificar existencia
console.log(colores.has("rojo")); // true
// Convertir array con duplicados a único
let numerosConDuplicados = [1, 2, 2, 3, 3, 3, 4];
let numerosUnicos = [...new
Set(numerosConDuplicados)];
console.log(numerosUnicos); // [1, 2, 3, 4]
// Iterar
colores.forEach(color => {
 console.log(color);
});
// Eliminar
colores.delete("azul");
console.log([...colores]); // ["rojo", "verde"]


//Casos de Uso Prácticos


// Cache con Map
let cache = new Map();
function obtenerDatos(id) {
 if (cache.has(id)) {
 console.log("Datos del cache");
 return cache.get(id);
 }
 // Simular llamada a API
 let datos = `Datos para ${id}`;
 cache.set(id, datos);
 console.log("Datos de la API");
 return datos;
}
obtenerDatos(1); // "Datos de la API"
obtenerDatos(1); // "Datos del cache"
// Tags únicos con Set
let articulo = {
 titulo: "JavaScript Avanzado",
 tags: new Set(["javascript", "programación", "web"])
};
articulo.tags.add("frontend");
articulo.tags.add("javascript"); // No se duplica
console.log([...articulo.tags]); // ["javascript",
"programación", "web", "frontend"]