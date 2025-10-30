// Ejercicio 17: Manejo de Errores con Try-Catch


//Estructura Básica
try {
  // Código que podría fallar
  let resultado = 10 / 0;
  console.log(resultado);
} catch (error) {
  // Qué hacer si hay error
  console.log("Ocurrió un error:", error.message);
} finally {
  // Código que siempre se ejecuta
  console.log("Proceso terminado");
}

// Ejemplo con JSON

function parsearJSON(texto) {
    try {
    let objeto = JSON.parse(texto);
    return objeto;
    } catch (error) {
    console.log("JSON inválido:", error.message);
    return null;
    }
   }
   // Probar con JSON válido
   let bueno = parsearJSON('{"nombre": "Ana"}');
   console.log(bueno); // {nombre: "Ana"}
   // Probar con JSON inválido
   let malo = parsearJSON('{nombre: Ana}'); // Sin comillas
   console.log(malo); // null


//Lanzar Errores Personalizados

function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir por cero");
  }
  return a / b;
}
try {
  console.log(dividir(10, 2)); // 5
  console.log(dividir(10, 0)); // ¡Error!
} catch (error) {
  alert("Error: " + error.message);
}
