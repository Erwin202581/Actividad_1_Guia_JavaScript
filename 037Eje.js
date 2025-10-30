// Ejercicio 37: Service Workers - JavaScript en Segundo Plano

// mi-pwa/
├── index.html
├── main.js
├── sw.js (Service Worker)
└── manifest.json


// sw.js (Service Worker)

const CACHE_NAME = 'mi-app-v1';
const URLS_CACHE = [
 '/',
 '/index.html',
 '/main.js',
 '/styles.css'
];
// Instalar Service Worker
self.addEventListener('install', event => {
 console.log('Service Worker: Instalando...');

 event.waitUntil(
 caches.open(CACHE_NAME)
 .then(cache => {
 console.log('Service Worker: Cacheando archivos');
 return cache.addAll(URLS_CACHE);
 })
 );
});
// Interceptar peticiones de red
self.addEventListener('fetch', event => {
 event.respondWith(
 caches.match(event.request)
 .then(response => {
 // Si está en cache, devolverlo
 if (response) {
 return response;
 }

 // Si no, ir a la red
 return fetch(event.request);
 })
 );
});


//main.js (Registrar SW)

// Verificar soporte
if ('serviceWorker' in navigator) {
 window.addEventListener('load', () => {
 navigator.serviceWorker.register('/sw.js')
 .then(registration => {
 console.log('SW registrado:', registration);
 })
 .catch(error => {
 console.log('SW falló:', error);
 });
 });
}
// Función para mostrar notificaciones
async function mostrarNotificacion() {
 if ('Notification' in window) {
 let permiso = await Notification.requestPermission();

 if (permiso === 'granted') {
 let registro = await navigator.serviceWorker.ready;

 registro.showNotification('¡Hola!', {
 body: 'Esta es una notificación desde tu PWA',
 icon: '/icon-192x192.png',
 badge: '/badge-72x72.png'
 });
 }
 }
}
document.getElementById('notificar').addEventListener('click', mostrarNotificacion);


// manifest.json (Configuración PWA)


{
    "name": "Mi Primera PWA",
    "short_name": "MiPWA",
    "description": "Una Progressive Web App de ejemplo",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#000000",
    "icons": [
    {
    "src": "/icon-192x192.png",
    "sizes": "192x192",
    "type": "image/png"
    },
    {
    "src": "/icon-512x512.png",
    "sizes": "512x512",
    "type": "image/png"
    }
    ]
   }