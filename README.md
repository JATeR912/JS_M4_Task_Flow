# TaskFlow ⏱️✨

TaskFlow es una aplicación web interactiva para gestionar tareas. Te permite organizarlas, filtrarlas en tiempo real y controlar tus tiempos de entrega con fecha límite. Incluye un widget del clima en vivo que muestra mensajes motivacionales según la temperatura actual.

## ✨ Características principales

*   **Gestión Completa:** Agrega, completa y elimina tareas de forma dinámica.
*   **Filtro en Tiempo Real:** Buscador rápido para encontrar tareas por su nombre.
*   **Control de Tiempo Límite:** Alerta visual en las tarjetas (cambio de color) cuando quedan menos de 10 minutos o cuando el tiempo de entrega ha finalizado.
*   **Clima Inteligente:** Conexión en vivo con OpenWeatherMap para mostrar la temperatura actual de Santiago y consejos personalizados.
*   **Persistencia Local:** Las tareas no se borran; se quedan guardadas de forma segura en el navegador (`localStorage`).
  
<img width="1917" height="907" alt="image" src="https://github.com/user-attachments/assets/be109a0d-f35a-4062-9b97-cc51cbc363e8" />

<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/5c6d4f11-9615-461b-b507-8032d81ba586" />

<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/fd815f02-a6fe-4695-ac5c-16ac21589dce" />


## 🛠️ Tecnologías utilizadas

*   **HTML5** y **CSS3** para la estructura y estilos base.
*   **Bootstrap 5** para un diseño responsivo y limpio.
*   **JavaScript (ES6+)** para toda la lógica interna, manejo del DOM y consumo asíncrono de APIs externas (`Fetch`).

### 🛠️ Explicación Técnica del Código (Breve Informe)

Para dar cumplimiento a los requerimientos del módulo, el archivo `scripts.js` se estructuró dividiendo la lógica en los siguientes bloques funcionales:

#### 1. Estructura de Datos y Persistencia (Clases y LocalStorage)
*   **Clase Tarea:** Funciona como el molde para cada actividad. Define propiedades como el título, descripción, estado (`completada`), fecha de creación y la `fechaLimite`. Genera un identificador único usando `Date.now()`.
*   **Clase GestorTareas:** Centraliza las acciones de la aplicación mediante un arreglo de objetos. Contiene los métodos para añadir elementos a la lista (usando el operador *Spread* `...`) y filtrarlos mediante `.filter()`.
*   **Persistencia:** Cuenta con métodos para transformar la estructura de datos a formato de texto con `JSON.stringify()` y almacenarla en `localStorage`. Al recargar, recupera los datos y reconstruye las instancias utilizando `.map()`.

#### 2. Interfaz Dinámica y Captura de Datos (DOM y Eventos)
*   **Función mostrarTareas():** Es el motor visual. En lugar de reescribir bloques con texto plano, genera las tarjetas de forma segura en memoria mediante `document.createElement()`, configurando sus clases de Bootstrap y atributos correspondientes antes de inyectarlas al contenedor principal con `appendChild()`.
*   **Sistema de Eventos:** El script escucha y reacciona de forma segmentada:
    *   `submit`: Procesa el formulario del modal, limpia los inputs y oculta la ventana.
    *   `keyup`: Filtra las tareas de forma inmediata comparando el texto ingresado con los títulos de las tarjetas mediante `.includes()`.
    *   `click`: Aplica delegación de eventos en el contenedor padre para identificar si el usuario presionó los botones específicos de eliminar o cambiar el estado de completado.
    *   `mouseover / mouseout`: Modifica los estilos en línea de forma dinámica cambiando el tipo de cursor.

#### 3. Flujo Asíncrono y Consumo de APIs (Fetch y Temporizadores)
*   **Simulación de Red:** Al guardar una tarea, se utiliza un `setTimeout` de 2 segundos para simular de forma asíncrona los tiempos de espera de un servidor real antes de confirmar la inserción con un aviso en pantalla (`alert`).
<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/bdc53d08-e59c-48b7-b605-3660c8c11e2e" />

*   **Controlador de Tiempo Límite:** Mediante un `setInterval` que se ejecuta cada 1 segundo, se calcula la diferencia en milisegundos entre la hora actual del sistema y la `fechaLimite` de cada tarea. Si el tiempo restante está en zona de riesgo (menos de 10 minutos) o expira, se modifican dinámicamente los textos y los colores de fondo de las tarjetas físicas.
<img width="1917" height="906" alt="image" src="https://github.com/user-attachments/assets/ea003da8-ec1c-46a8-a878-1805e2add6bf" />

*   **Consumo de API Externa (OpenWeatherMap):** Se implementó una función asíncrona (`async/await`) protegida por bloques `try/catch`. Realiza una petición `GET` a través de `fetch()` para obtener el estado meteorológico actual de Santiago. El código desestructura la respuesta del servidor (*Destructuring*) y evalúa la temperatura para inyectar un mensaje motivacional personalizado según el clima actual.
<img width="1892" height="230" alt="image" src="https://github.com/user-attachments/assets/9ca737db-4d29-4d2a-8346-0a375830e5b5" />


## 🚀 Cómo probarlo localmente

1. Clona este repositorio o descarga los archivos.
2. Asegúrate de tener tu archivo `config.js` en la raíz con tu API Key de OpenWeather:

   ```javascript
   export const API_KEY = "TU_API_KEY_AQUÍ";
   ```
