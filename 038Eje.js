// Ejercicio 38: Web Components - Elementos Personalizados



//<!-- 
Uso de los componentes -->
<mi-boton>Haz Click</mi-boton>
<tarjeta-usuario
 nombre="Ana García"
 email="ana@ejemplo.com"
 avatar="https://i.pravatar.cc/50?img=1">
</tarjeta-usuario>
<script>
// Escuchar eventos personalizados
document.querySelector('miboton').addEventListener('mi-click', (e) => {
 alert(e.detail.mensaje);
});
// Cambiar atributos dinámicamente
setTimeout(() => {
 document.querySelector('tarjetausuario').setAttribute('nombre', 'Carlos López');
}, 3000);
</script>


// Definir componente personalizado
class MiBoton extends HTMLElement {
 constructor() {
 super();

 // Crear Shadow DOM (encapsulación)
 this.attachShadow({ mode: 'open' });

 // HTML del componente
 this.shadowRoot.innerHTML = `




