// Ejercicio 36: IndexedDB - Base de Datos del Navegador

//Configuración y Conexión

class BaseDatos {
    constructor() {
    this.db = null;
    this.version = 1;
    this.nombre = 'MiAppDB';
    }
   
    async inicializar() {
    return new Promise((resolve, reject) => {
    let request = indexedDB.open(this.nombre, this.version);
   
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
    this.db = request.result;
    resolve(this.db);
    };
   
    // Configurar estructura la primera vez
    request.onupgradeneeded = (event) => {
    this.db = event.target.result;
   
    // Crear almacén de objetos (como una tabla)
    if (!this.db.objectStoreNames.contains('usuarios')) {
    let store = this.db.createObjectStore('usuarios', {
    keyPath: 'id',
    autoIncrement: true
    });
   
    // Crear índices para búsquedas rápidas
    store.createIndex('email', 'email', { unique: true });
    store.createIndex('nombre', 'nombre', { unique: false });
    }
    };
    });
    }


    // Insertar Datos

    async agregarUsuario(usuario) {
        let transaction = this.db.transaction(['usuarios'],
       'readwrite');
        let store = transaction.objectStore('usuarios');
       
        return new Promise((resolve, reject) => {
        let request = store.add(usuario);
       
        request.onsuccess = () => {
        resolve(request.result); // ID generado
        };
       
        request.onerror = () => {
        reject(request.error);
        };
        });
       }
       // Uso
       let db = new BaseDatos();
       await db.inicializar();
       let nuevoUsuario = {
        nombre: 'Ana García',
        email: 'ana@ejemplo.com',
        fechaRegistro: new Date()
       };
       let id = await db.agregarUsuario(nuevoUsuario);
       console.log('Usuario agregado con ID:', id);

       
// Leer Datos

async obtenerUsuario(id) {
    let transaction = this.db.transaction(['usuarios'],
   'readonly');
    let store = transaction.objectStore('usuarios');
   
    return new Promise((resolve, reject) => {
    let request = store.get(id);
   
    request.onsuccess = () => {
    resolve(request.result);
    };
   
    request.onerror = () => {
    reject(request.error);
    };
    });
   }
   async buscarPorEmail(email) {
    let transaction = this.db.transaction(['usuarios'],
   'readonly');
    let store = transaction.objectStore('usuarios');
    let index = store.index('email');
   
    return new Promise((resolve, reject) => {
    let request = index.get(email);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    });
   }
   // Uso
   let usuario = await db.obtenerUsuario(1);
   let porEmail = await
   db.buscarPorEmail('ana@ejemplo.com');

   //Actualizar y Eliminar

   async actualizarUsuario(id, datosNuevos) {
    let usuario = await this.obtenerUsuario(id);
    if (!usuario) throw new Error('Usuario no
   encontrado');
    Object.assign(usuario, datosNuevos);
    let transaction = this.db.transaction(['usuarios'],
   'readwrite');
    let store = transaction.objectStore('usuarios');
    return new Promise((resolve, reject) => {
    let request = store.put(usuario);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    });
   }
   async eliminarUsuario(id) {
    let transaction = this.db.transaction(['usuarios'],
   'readwrite');
    let store = transaction.objectStore('usuarios');
    return new Promise((resolve, reject) => {
    let request = store.delete(id);
    request.onsuccess = () => resolve(true);
    request.onerror = () => reject(request.error);
    });
   }
   // Uso
   await db.actualizarUsuario(1, { nombre: 'Ana María
   García' });
   await db.eliminarUsuario(2);async actualizarUsuario(id, datosNuevos) {
    let usuario = await this.obtenerUsuario(id);
    if (!usuario) throw new Error('Usuario no
   encontrado');
    Object.assign(usuario, datosNuevos);
    let transaction = this.db.transaction(['usuarios'],
   'readwrite');
    let store = transaction.objectStore('usuarios');
    return new Promise((resolve, reject) => {
    let request = store.put(usuario);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    });
   }
   async eliminarUsuario(id) {
    let transaction = this.db.transaction(['usuarios'],
   'readwrite');
    let store = transaction.objectStore('usuarios');
    return new Promise((resolve, reject) => {
    let request = store.delete(id);
    request.onsuccess = () => resolve(true);
    request.onerror = () => reject(request.error);
    });
   }
   // Uso
   await db.actualizarUsuario(1, { nombre: 'Ana María
   García' });
   await db.eliminarUsuario(2);