// Ejercicio 1: Variables y Declaraciones

<!DOCTYPE html>
<html lang="es">
<head>
 <meta charset="UTF-8">
 <meta name="viewport" content="width=device-width, initial-scale=1.0">
 <title>Ejercicio 1: Variables</title>
</head>
<body>
 <h1>Variables en JavaScript</h1>
 <div id="resultado"></div>

 <script>
 // Declaración con let (variable que puede cambiar)
 let nombre = "Juan";
 let edad = 25;
 let activo = true;

 // Declaración con const (constante, no puede cambiar)
 const PI = 3.14159;
 const PAIS = "España";

 // Mostrar en consola
 console.log("Nombre:", nombre);
 console.log("Edad:", edad);
 console.log("Activo:", activo);
 console.log("PI:", PI);
 console.log("País:", PAIS);

 // Cambiar valor de variable let
 nombre = "María";
 edad = 30;

 console.log("Nuevo nombre:", nombre);
 console.log("Nueva edad:", edad);

 // Mostrar en la página
 document.getElementById("resultado").innerHTML = `
 <p>Nombre: ${nombre}</p>
 <p>Edad: ${edad}</p>
 <p>Activo: ${activo}</p>
 <p>PI: ${PI}</p>
 <p>País: ${PAIS}</p>
 `;
 </script>
</body>
</html>
