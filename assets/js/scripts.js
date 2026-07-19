//Llamar al input para filtrar
const inputInteractivo = document.querySelector("#inputInteractivo");
//Lamar al formulario
const form = document.querySelector("#formNuevaTarea");
const inputNombre = document.querySelector("#inputNombre");
const inputDescripcion = document.querySelector("#inputDescripcion");
const inputFechaLimite = document.querySelector("#inputFechaLimite");
const modalAgregarTarea = document.querySelector("#modalTarea");
//Llamar al div donde se muestran las tareas para mostrarlas, completarlas y eliminarlas
const contenedorTareas = document.querySelector("#contenedorTareas");
//Llamar al <p> que dice no hay tareas
const mensajeVacio = document.querySelector("#mensajeVacio");
const textoApi = document.querySelector("#textoApi");
//Llamar los componentes de la API externa y la apikey

const zonaApi = document.querySelector("#zonaApi");
import { API_KEY } from "./config.js";

const modalFormulario = new bootstrap.Modal(modalAgregarTarea);

//Buscar tareas en el input
inputInteractivo.addEventListener("keyup", (event) => {
  const textoBusqueda = event.target.value.toLowerCase();
  const tarjetas = contenedorTareas.querySelectorAll(".card");
  let coincidencias = 0; //Se usa un contador para revizar si encontramos algo

  tarjetas.forEach((tarjeta) => {
    const tituloTarea = tarjeta
      .querySelector(".card-title")
      .textContent.toLowerCase();

    //Si el nombre de la tarea incluye lo que escribió el usuario, la muestra
    if (tituloTarea.includes(textoBusqueda)) {
      tarjeta.classList.remove("d-none");
      coincidencias++; //Suma 1 si hay una coincidencia
    } else {
      tarjeta.classList.add("d-none");
    }
  });

  //Cambiia de mensaje segun las coincidencias
  if (coincidencias === 0 && tarjetas.length > 0) {
    //Si no encuentra ninguna coincidencia y si hay cards
    mensajeVacio.innerText = "No hay tareas con ese nombre.";
    mensajeVacio.classList.remove("d-none");
  } else if (tarjetas.length === 0) {
    //Si no encuentara ninguna coincidencia y no hay cards, cambia el mensaje
    mensajeVacio.innerText =
      "No hay tareas registradas aún. ¡Comienza agregando una!";
    mensajeVacio.classList.remove("d-none");
  } else {
    mensajeVacio.classList.add("d-none");
  }
});

// clase Tarea
class Tarea {
  constructor(nombre, descripcion, fechaLimite) {
    this.id = Date.now();
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.completada = false;
    this.fechaCreacion = new Date().toLocaleDateString();
	this.fechaLimite = fechaLimite;
  }

  toggleEstado() {
    this.completada = !this.completada;
  }
}

// clase GestorTareas
class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(nombre, descripcion, fechaLimite) {
    const nuevaTarea = new Tarea(nombre, descripcion, fechaLimite);
    this.tareas = [...this.tareas, nuevaTarea];
    this.guardarEnLocalStorage();
    return nuevaTarea;
  }

  eliminarTarea(id) {
    this.tareas = this.tareas.filter((tarea) => tarea.id !== id);
    this.guardarEnLocalStorage();
  }

  // Guardar tareas en localStorage para poder recuperarlas después
  guardarEnLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(this.tareas));
  }

  // Recuperar tareas guardadas en localStorage y usar prototype para crear instancias de Tarea
  cargarDesdeLocalStorage() {
    const datos = localStorage.getItem("tareas");
    if (datos) {
      const tareasGuardadas = JSON.parse(datos);

      this.tareas = tareasGuardadas.map((t) => {
        const tareaRecuperadaJSON = new Tarea(t.nombre, t.descripcion, t.fechaLimite);

        tareaRecuperadaJSON.id = t.id;
        tareaRecuperadaJSON.completada = t.completada;
        tareaRecuperadaJSON.fechaCreacion = t.fechaCreacion;
		tareaRecuperadaJSON.fechaLimite = t.fechaLimite;

        return tareaRecuperadaJSON;
      });
    }
  }
}

const gestor = new GestorTareas();
gestor.cargarDesdeLocalStorage();
//Se añade un falso loader para que se vea que se estan cargando las tareas
setTimeout(() => {
	mostrarTareas();
}, 2000);

//funcion mostrarTareas() crea las cards de las tareas
function mostrarTareas() {
  contenedorTareas.innerHTML = "";
  //Revisamos si hay tareas y muestra un mensaje en consecuencia
  if (gestor.tareas.length === 0) {
    mensajeVacio.innerText =
      "No hay tareas registradas aún. ¡Comienza agregando una!"; // Muestra el mensaje si no hay tareas
    mensajeVacio.classList.remove("d-none");
  } else {
    mensajeVacio.classList.add("d-none"); // Oculta el mensaje y muestra las tareas
  }

  gestor.tareas.forEach((tarea) => {
    //Creamos las cards para cada tarea sin usar innerHtml
    const card = document.createElement("div");
    card.classList.add("card", "shadow-sm");
    card.setAttribute("data-id", tarea.id);

    if (tarea.completada) {
      card.classList.add(
        "text-decoration-line-through",
        "text-muted",
        "bg-light",
    	);
    }

    const cardBody = document.createElement("div");
    cardBody.classList.add(
      "card-body",
      "d-flex",
      "flex-column",
      "flex-md-row",
      "justify-content-between",
      "align-items-md-center",
      "gap-3",
    );

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("flex-grow-1");

    const titulo = document.createElement("h5");
    titulo.classList.add("card-title", "mb-1");
    titulo.textContent = tarea.nombre;

    const descripcion = document.createElement("p");
    descripcion.classList.add("card-text", "mb-1", "text-secondary");
    descripcion.textContent = tarea.descripcion;

    const fecha = document.createElement("small");
    fecha.classList.add("text-muted", "d-block");
    fecha.textContent = `Creado el: ${tarea.fechaCreacion}`;
	const fechaLimiteTexto = document.createElement("small");

	const formatoFecha = new Date(tarea.fechaLimite).toLocaleString();
	fechaLimiteTexto.classList.add("text-danger", "d-block", "fw-bold", "fecha-limite-label");
	fechaLimiteTexto.textContent = `⏳ Límite: ${formatoFecha}`;

    infoDiv.appendChild(titulo); //Se añade el nombre de la tarea
    infoDiv.appendChild(descripcion); //Se añade la descripcion
    infoDiv.appendChild(fecha); //Se añade la fecha que se obtuvo con date
	infoDiv.appendChild(fechaLimiteTexto);//Se añade la fecha limite

    const botonesDiv = document.createElement("div");
    botonesDiv.classList.add("d-flex", "gap-2");

    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = tarea.completada ? "Desmarcar" : "Completar";
    btnCompletar.classList.add("btn", "btn-sm", "btn-completar");
    btnCompletar.classList.add(
      tarea.completada ? "btn-warning" : "btn-success",
    );

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn", "btn-danger", "btn-sm", "btn-eliminar");

    //Unimos los botones
    botonesDiv.appendChild(btnCompletar);
    botonesDiv.appendChild(btnEliminar);

    //Juntamos los elementos en la card
    cardBody.appendChild(infoDiv);
    cardBody.appendChild(botonesDiv);
    card.appendChild(cardBody);

    // Inyectamos la card completa
    contenedorTareas.appendChild(card);
  });
}

//Interarctividad en la card
contenedorTareas.addEventListener("mouseover", (event) => {
  const tarjeta = event.target.closest(".card");
  if (tarjeta) {
    tarjeta.style.cursor = "pointer";
    tarjeta.style.transform = "scale(1.02)";
  }
});

// Evento mouseout para volver al tamaño original de la card
contenedorTareas.addEventListener("mouseout", (event) => {
  const tarjeta = event.target.closest(".card");
  if (tarjeta) {
    tarjeta.style.transform = "scale(1)";
  }
});

contenedorTareas.addEventListener("click", (event) => {
  const tarjeta = event.target.closest(".card"); // Busca la tarjeta dentro del clic
  if (!tarjeta) return; // Si el clic no fue dentro de una tarjeta, no hacemos nada

  const tareaId = Number(tarjeta.getAttribute("data-id")); //Se obtiene el id, asi se sabe que tarea afectara el clic en el boton

  if (event.target.classList.contains("btn-eliminar")) {
    //Para eliminar
    if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
      gestor.eliminarTarea(tareaId);
      mostrarTareas();
    }
  }

  if (event.target.classList.contains("btn-completar")) {
    //Para completar o desmarcar
    const tareaEncontrada = gestor.tareas.find((t) => t.id === tareaId);
    if (tareaEncontrada) {
      tareaEncontrada.toggleEstado(); // Cambia el estado
      gestor.guardarEnLocalStorage();
      mostrarTareas();
    }
  }
});

//Limpiar formulario en el modal sii se presiona cancelar
modalAgregarTarea.addEventListener("hidden.bs.modal", () => {
  form.reset(); // Limpia todos los inputs automáticamente
});

// Escuchamos el envío del formulario
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Esto quita el foco del botón que envió para evitar la advertencia de accesibilidad, lo tuve que buscar en internet
  if (document.activeElement) {
    document.activeElement.blur();
  }

  const nombre = inputNombre.value.trim();
  const descripcion = inputDescripcion.value.trim();
  const fechaLimite = inputFechaLimite.value;

  if (nombre) {
    form.reset();
    modalFormulario.hide();

    setTimeout(async () => {
      try {
        const tareaCreada = gestor.agregarTarea(nombre, descripcion, fechaLimite);
        mostrarTareas();

        const respuesta = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            method: "POST",
            body: JSON.stringify({
              title: tareaCreada.nombre,
              body: tareaCreada.descripcion,
              userId: tareaCreada.id,
			  fechaLimite: tareaCreada.fechaLimite,
            }),
            headers: {
              "Content-type": "application/json; charset=UTF-8",
            },
          },
        );

        if (!respuesta.ok) {
          throw new Error("No se pudo sincronizar con el servidor externo.");
        }

        // Notificación tras 2 segundos
        alert(
          `¡Tarea "${tareaCreada.nombre}" agregada y sincronizada exitosamente!`,
        );
      } catch (error) {
        console.error("Error en la petición asíncrona:", error);
        alert("Hubo un problema al sincronizar la tarea con el servidor.");
      }
    }, 2000);
  }
});

// Función asíncrona con try/catch para consumir la API de OpenWeatherMap
async function obtenerClima() {
  try {
    //Usamos la URL configurada para Santiago
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Santiago&appid=${API_KEY}&units=metric&lang=es`;

    const respuesta = await fetch(url);

    //Validaciones de estado
    if (respuesta.status === 404) {
      textoApi.innerText = "❌ Ciudad no encontrada en el servidor.";
      return;
    }
    if (respuesta.status === 401) {
      textoApi.innerText = "❌ API Key de OpenWeather no válida.";
      return;
    }
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const data = await respuesta.json();
	//Destructuring
    const { name: ciudad, sys: { country: pais }, main: { temp }, weather } = data;
	const [{ description: descripcion }] = weather;
	
    //Mensaje personalizado segun la temperatura
    let mensajeMotivacional = "";

    if (temp >= 30) {
      mensajeMotivacional =
        "🥵 ¡No te derritas haciendo las tareas! Recuerda beber agua y mantenerte hidratado.";
    } else if (temp <= 13) {
      mensajeMotivacional =
        "🥶 Hace frío para trabajar en tus tareas. Prepara algo caliente, abrígate bien y ¡dale con todo!";
    } else {
      mensajeMotivacional =
        "✨ El clima está ideal para concentrarse. ¡Aprovecha el impulso y avanza en tu lista!";
    }

    //Mostramos el clima inyectando el HTML
    textoApi.innerHTML = `
      📍 <strong>${ciudad}, ${pais}</strong>: ${temp}°C, ${descripcion.toLowerCase()}. 
      <br><span class="text-primary fw-medium mt-1 d-block">💡 ${mensajeMotivacional}</span>
    `;
  } catch (error) {
    console.error("Error en la petición de OpenWeather:", error);
    textoApi.innerText =
      "No se pudo sincronizar el clima en vivo, pero tus tareas locales están a salvo.";
  }
}

//Ejecución automática al cargar la app
obtenerClima();

//Cambia el formato de la fecha y hora
modalAgregarTarea.addEventListener("show.bs.modal", () => {
  const ahora = new Date();
  const año = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  const horas = String(ahora.getHours()).padStart(2, '0');
  const mins = String(ahora.getMinutes()).padStart(2, '0');
  
  inputFechaLimite.min = `${año}-${mes}-${dia}T${horas}:${mins}`;
});

//Controlador maestro tiempo limite
setInterval(() => {
  const ahora = new Date(); //Hora actual del sistema
 
  gestor.tareas.forEach((tarea) => {
    if (tarea.completada) return;  //SI LA TAREA ESTÁ COMPLETADA, ignoramos su cronómetro

    const limite = new Date(tarea.fechaLimite);
    const diferenciaTiempo = limite - ahora; // Diferencia en milisegundos

    const tarjetaDOM = contenedorTareas.querySelector(`[data-id="${tarea.id}"]`); //Busca la card
    if (!tarjetaDOM) return;

    if (diferenciaTiempo <= 0) {    //Sin tiempo de entrega cambia el fondo a rojo y el mensaje
      tarjetaDOM.style.backgroundColor = "#f8d7da"; 
      const label = tarjetaDOM.querySelector(".fecha-limite-label");
      if (label) label.textContent = "⏰ ¡Tiempo de entrega finalizado!";
    } 

    else if (diferenciaTiempo <= 10 * 60 * 1000) {   //Si queda menos de 10 min cambia el fondo a amarillo y avisa que quedan 10 min
      tarjetaDOM.style.backgroundColor = "#fff3cd";
      const minutosRestantes = Math.ceil(diferenciaTiempo / (1000 * 60));
      const label = tarjetaDOM.querySelector(".fecha-limite-label");
      if (label) label.textContent = `⚠️ ¡Quedan solo ${minutosRestantes} min!`;
    }
  });
}, 1000); // Revisa y actualiza cada 1 segundo

setInterval(() => {
  const ahora = new Date(); //Hora actual del sistema
 
  gestor.tareas.forEach((tarea) => {
    const tarjetaDOM = contenedorTareas.querySelector(`[data-id="${tarea.id}"]`); //Busca la card
    if (!tarjetaDOM) return;

    // SI LA TAREA ESTÁ COMPLETADA, limpiamos los colores de alerta previos para que no choque el diseño
    if (tarea.completada) {
      tarjetaDOM.style.backgroundColor = "";
      return;
    }

    const limite = new Date(tarea.fechaLimite);
    const diferenciaTiempo = limite - ahora; // Diferencia en milisegundos
    const label = tarjetaDOM.querySelector(".fecha-limite-label");

    if (diferenciaTiempo <= 0) {    //Sin tiempo de entrega cambia el fondo a rojo y el mensaje
      tarjetaDOM.style.backgroundColor = "#f8d7da"; 
      if (label) label.textContent = "⏰ ¡Tiempo de entrega finalizado!";
    } 

    else if (diferenciaTiempo <= 10 * 60 * 1000) {   //Si queda menos de 10 min cambia el fondo a amarillo y avisa que quedan 10 min
      tarjetaDOM.style.backgroundColor = "#fff3cd";
      const minutosRestantes = Math.ceil(diferenciaTiempo / (1000 * 60));
      if (label) label.textContent = `⚠️ ¡Quedan solo ${minutosRestantes} min!`;
    }
    
    else {
      // Si la tarea está a salvo del tiempo, limpiamos los fondos inline
      tarjetaDOM.style.backgroundColor = "";
      if (label) {
        const formatoFecha = new Date(tarea.fechaLimite).toLocaleString();
        label.textContent = `⏳ Límite: ${formatoFecha}`;
      }
    }
  });
}, 1000); // Revisa y actualiza cada 1 segundo
