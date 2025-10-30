// Ejercicio 34: Proxy - Interceptando Operaciones

//Proxy Básico - Interceptar Acceso

let persona = {
    nombre: "Ana",
    edad: 25
   };
   // Crear proxy que intercepta operaciones
   let personaProxy = new Proxy(persona, {
    // Interceptar lectura de propiedades
    get(objetivo, propiedad) {
    console.log(`Leyendo propiedad: ${propiedad}`);
    return objetivo[propiedad];
    },
   
    // Interceptar escritura de propiedades
    set(objetivo, propiedad, valor) {
    console.log(`Escribiendo ${propiedad} = ${valor}`);
   
    // Validación personalizada
    if (propiedad === 'edad' && valor < 0) {
    throw new Error("La edad no puede ser negativa");
    }
   
    objetivo[propiedad] = valor;
    return true;
    }
   });
   console.log(personaProxy.nombre); // "Leyendo propiedad: nombre" -> "Ana"
   personaProxy.edad = 26; // "Escribiendo edad = 26"
   // personaProxy.edad = -5; // Error: La edad no puede ser negativa

   
// Proxy Avanzado - Propiedades Virtuales

let usuario = {
    nombre: "Carlos",
    apellido: "García"
   };
   let usuarioProxy = new Proxy(usuario, {
    get(objetivo, propiedad) {
    // Propiedad virtual calculada
    if (propiedad === 'nombreCompleto') {
    return `${objetivo.nombre} ${objetivo.apellido}`;
    }
   
    // Propiedades normales
    return objetivo[propiedad];
    },
   
    set(objetivo, propiedad, valor) {
    // Interceptar asignación a propiedad virtual
    if (propiedad === 'nombreCompleto') {
    let partes = valor.split(' ');
    objetivo.nombre = partes[0];
    objetivo.apellido = partes.slice(1).join(' ');
    return true;
    }
   
    objetivo[propiedad] = valor;
    return true;
    }
   });
   console.log(usuarioProxy.nombreCompleto); // "Carlos García"
   usuarioProxy.nombreCompleto = "María López Pérez";
   console.log(usuarioProxy.nombre); // "María"
   console.log(usuarioProxy.apellido); // "López Pérez"
   

   //Caso de Uso: Array con Propiedades Negativas

   function crearArrayBidireccional(array) {
    return new Proxy(array, {
    get(objetivo, propiedad) {
    let indice = parseInt(propiedad);
    // Índices negativos
    if (indice < 0) {
    return objetivo[objetivo.length + indice];
    }
    return objetivo[propiedad];
    }
    });
   }
   let arr = crearArrayBidireccional([1, 2, 3, 4, 5]);
   console.log(arr[-1]); // 5 (último elemento)
   console.log(arr[-2]); // 4 (penúltimo elemento)