// Ejercicio 2: Tipos de Datos Primitivos

<!DOCTYPE html>
<html lang="es">
<head>
 <meta charset="UTF-8">
 <meta name="viewport" content="width=device-width, initial-scale=1.0">
 <title>Ejercicio 2: Tipos de Datos</title>
 <style>
 body { font-family: Arial, sans-serif; margin: 20px; }
 .tipo { background: #f0f0f0; padding: 10px; margin: 10px 0; border-radius: 5px; }
 .resultado { color: #007acc; font-weight: bold; }
 </style>
</head>
<body>
 <h1>Tipos de Datos Primitivos en JavaScript</h1>
 <div id="contenido"></div>

 <script>
 // 1. STRING (cadena de texto)
 let texto = "Hola mundo";
 let textoComillas = 'JavaScript es genial';
 let textoTemplate = `Mi edad es ${25}`;

 // 2. NUMBER (números enteros y decimales)
 let entero = 42;
 let decimal = 3.14159;
 let negativo = -100;
 let infinito = Infinity;
 let noEsNumero = NaN; // Not a Number

 // 3. BOOLEAN (verdadero o falso)
 let verdadero = true;
 let falso = false;

 // 4. UNDEFINED (variable declarada pero sin valor)
 let sinDefinir;
 let explicitamenteUndefined = undefined;

 // 5. NULL (ausencia intencional de valor)
 let valorNulo = null;

 // 6. SYMBOL (identificador único)
 let simbolo = Symbol('id');
 let otroSimbolo = Symbol('id');

 // 7. BIGINT (números enteros muy grandes)
 let numeroGigante = 123456789012345678901234567890n;

 // Función para mostrar tipo y valor
 function mostrarTipo(variable, nombre) {
 return `
 <div class="tipo">
 <strong>${nombre}:</strong>
 <span class="resultado">${variable}</span>
 (Tipo: ${typeof variable})
 </div>
 `;
 }

 // Mostrar todos los tipos
 let html = `
 <h2>Ejemplos de cada tipo:</h2>
 ${mostrarTipo(texto, 'String simple')}
 ${mostrarTipo(textoComillas, 'String con comillas simples')}
 ${mostrarTipo(textoTemplate, 'Template literal')}
 ${mostrarTipo(entero, 'Número entero')}
 ${mostrarTipo(decimal, 'Número decimal')}
 ${mostrarTipo(negativo, 'Número negativo')}
 ${mostrarTipo(infinito, 'Infinito')}
 ${mostrarTipo(noEsNumero, 'NaN')}
 ${mostrarTipo(verdadero, 'Boolean true')}
 ${mostrarTipo(falso, 'Boolean false')}
 ${mostrarTipo(sinDefinir, 'Undefined automático')}
 ${mostrarTipo(explicitamenteUndefined, 'Undefined explícito')}
 ${mostrarTipo(valorNulo, 'Null')}
 ${mostrarTipo(simbolo, 'Symbol')}
 ${mostrarTipo(numeroGigante, 'BigInt')}
 `;

 document.getElementById('contenido').innerHTML = html;

 // Comparaciones interesantes en consola
 console.log('=== COMPARACIONES INTERESANTES ===');
 console.log('typeof null:', typeof null); // "object" (bug histórico)
 console.log('simbolo === otroSimbolo:', simbolo === otroSimbolo); // false
 console.log('NaN === NaN:', NaN === NaN); // false
 console.log('Number.isNaN(NaN):', Number.isNaN(NaN)); // true
 </script>
</body>
</html>
