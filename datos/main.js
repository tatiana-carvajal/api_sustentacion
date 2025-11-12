// URL base apunta al script PHP local, que ahora apunta a la API de Álbumes
const API_URL = "./api.php";

// URL base para detalles individuales (usamos la API externa ya que el PHP solo trae la lista)
const DETAILS_API_URL = "https://jsonplaceholder.typicode.com/albums";


// Referencias al DOM
const tablaBody = document.querySelector("#tablaPersonajes tbody");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
// Asegurarse de que Bootstrap esté cargado antes de inicializar Modal
const modal = new bootstrap.Modal(document.getElementById("modalPersonaje"));


// Función para cargar álbumes (mantenemos el nombre 'cargarPersonajes' para mínima modificación)
async function cargarPersonajes() {
    try {
        const respuesta = await fetch(API_URL);
        const datos = await respuesta.json(); // Ahora es un array de Álbumes (sin la propiedad .results)

        tablaBody.innerHTML = "";

        // Antes era datos.results.forEach, ahora es directamente datos.forEach
        datos.forEach(album => {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${album.id}</td>            <td>${album.title}</td>         <td>${album.userId}</td>        <td>
                    <button class="btn btn-warning btn-sm" data-id="${album.id}">
                        Ver detalles
                    </button>
                </td>
            `;

            // La función mostrarDetalles sigue usando el ID
            fila.querySelector("button").addEventListener("click", () => mostrarDetalles(album.id));

            tablaBody.appendChild(fila);
        });
    } catch (error) {
        console.error("Error al cargar álbumes:", error);
        tablaBody.innerHTML = `<tr><td colspan="4" style="color: red; text-align: center;">Error al cargar los datos. Revisa la consola.</td></tr>`;
    }
}

// Función para el modal
async function mostrarDetalles(id) {
    try {
        // Hacemos el fetch directamente a la API externa para detalles del álbum
        const respuesta = await fetch(`${DETAILS_API_URL}/${id}`);
        const album = await respuesta.json(); // Objeto del Álbum

        modalTitle.textContent = `Álbum #${album.id}: ${album.title}`;
        
        // Se ajusta el contenido para mostrar los datos del álbum (ya no hay imagen, especie, etc.)
        modalContent.innerHTML = `
            <p><strong>ID de Álbum:</strong> ${album.id}</p>
            <p><strong>Título:</strong> ${album.title}</p>
            <p><strong>ID de Usuario (Propietario):</strong> ${album.userId}</p>
        `;

        modal.show();
    } catch (error) {
        console.error("Error al mostrar detalles del álbum:", error);
    }
}

document.addEventListener("DOMContentLoaded", cargarPersonajes);