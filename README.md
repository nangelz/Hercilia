# Versión Vanilla de Hercilia Bar

Esta es una versión del proyecto Hercilia Bar construida únicamente con HTML, CSS y JavaScript vanilla puro, sin frameworks como React ni servidores como Vite.

## Cómo ver la versión vanilla

1. Abre el archivo `vanilla/index.html` en tu navegador web.
2. La página se cargará completamente con HTML, CSS y JS vanilla.

## Características implementadas

- **Navegación**: Barra de navegación con enlaces suaves.
- **Hero Section**: Imagen de fondo con título y descripción.
- **Sección Sobre**: Texto descriptivo con imagen del equipo que cambia automáticamente.
- **Eventos**: Grid de eventos de abril con imágenes de fondo.
- **Testimonios**: Sección de reseñas de clientes con calificación.
- **Ubicación**: Mapa embebido de Google Maps con información de contacto.
- **Cócteles**: Carousel interactivo de cócteles con navegación automática y manual.
- **FAQ**: Preguntas frecuentes con detalles expandibles.
- **Contacto**: Botón para contactar por WhatsApp.
- **Footer**: Información de copyright.

## Funcionalidad JavaScript

- **Carousel automático**: Los cócteles cambian cada 4 segundos.
- **Navegación del carousel**: Botones anterior/siguiente y dots para navegación manual.
- **Responsive**: El carousel se adapta al número de items por vista según el ancho de pantalla.
- **Cambio de fotos del equipo**: La imagen en "Sobre" cambia cada 2 segundos aleatoriamente.
- **WhatsApp**: Botón que abre WhatsApp con mensaje predefinido.

## Archivos

- `index.html`: Estructura HTML de la página.
- `style.css`: Estilos CSS (combinación de App.css e index.css del proyecto original).
- `script.js`: Lógica JavaScript para funcionalidades dinámicas.
- `assets/`: Carpeta con imágenes y assets.

## Comparación con la versión React

La versión original usa React con componentes, estado con hooks, y Vite como servidor de desarrollo. Esta versión vanilla replica la funcionalidad usando:

- HTML estático en lugar de JSX.
- Variables JavaScript y manipulación del DOM en lugar de estado de React.
- Event listeners en lugar de onClick handlers.
- setInterval para efectos automáticos en lugar de useEffect.

Ambas versiones ofrecen la misma experiencia visual y funcional para el usuario final.