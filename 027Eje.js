//Ejercicio 27: Fetch API - Comunicándose con Servidores

// GET - Obtener Datos

async function obtenerUsuarios() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`Error HTTP:
   ${response.status}`);
    }

    let usuarios = await response.json();
    console.log(usuarios);

    // Mostrar solo nombres
    usuarios.forEach((user) => {
      console.log(user.name);
    });
  } catch (error) {
    console.log("Error al obtener usuarios:", error);
  }
}



// POST - Enviar Datos


async function crearPost(titulo, contenido) {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: titulo,
        body: contenido,
        userId: 1,
      }),
    });

    let nuevoPost = await response.json();
    console.log("Post creado:", nuevoPost);
    return nuevoPost;
  } catch (error) {
    console.log("Error:", error);
  }
}


// Con Indicador de Carga

async function cargarConIndicador() {
  // Mostrar cargando
  let loading = document.getElementById("loading");
  let contenido = document.getElementById("contenido");
  loading.style.display = "block";
  contenido.style.display = "none";
  try {
    let response = await fetch("https://api.ejemplo.com/datos");
    let datos = await response.json();
    // Mostrar datos
    contenido.innerHTML = JSON.stringify(datos, null, 2);
  } catch (error) {
    contenido.innerHTML = "Error: " + error.message;
  } finally {
    // Ocultar cargando
    loading.style.display = "none";
    contenido.style.display = "block";
  }
}