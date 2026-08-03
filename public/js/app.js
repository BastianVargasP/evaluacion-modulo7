let offset = 0;

const tabla = document.getElementById("tabla");

const mensaje = document.getElementById("mensaje");

const limite = document.getElementById("limite");

async function listar() {

    mensaje.textContent = "";

    const respuesta = await fetch(
        `/paises?limit=${limite.value}&offset=${offset}`
    );

    const datos = await respuesta.json();

    tabla.innerHTML = "";

    if (datos.length === 0) {
        mensaje.textContent = "No hay más registros.";
        return;
    }

    datos.forEach(pais => {
        tabla.innerHTML += `
        <tr>
            <td>${pais.nombre}</td>
            <td>${pais.continente}</td>
            <td>${pais.poblacion}</td>
            <td>${pais.pib_2019}</td>
            <td>${pais.pib_2020}</td>
        </tr>
        `;
    });
}

document
    .getElementById("listar")
    .addEventListener("click", ()=>{
        offset=0;
        listar();
    });

document
    .getElementById("siguiente")
    .addEventListener("click",()=>{
        offset += Number(limite.value);
        listar();

    });

document
    .getElementById("formAgregar")
    .addEventListener("submit",async(e)=>{

        e.preventDefault();

        mensaje.textContent="";

        const respuesta = await fetch("/paises",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre.value,
                continente:continente.value,
                poblacion:poblacion.value,
                pib2019:pib2019.value,
                pib2020:pib2020.value
            })
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {

            mensaje.className="error";
            mensaje.textContent = datos.error;

            return;

        }

        mensaje.className="ok";
        mensaje.textContent = datos.mensaje;

        // Limpiar el formulario
        document.getElementById("formAgregar").reset();

        // Volver a la primera página
        offset = 0;

        // Actualizar la tabla
        await listar();


    });

document
    .getElementById("formEliminar")
    .addEventListener("submit",async(e)=>{

        e.preventDefault();

        mensaje.textContent="";

        const nombre = document
            .getElementById("nombreEliminar")
            .value;

        const respuesta = await fetch(
            "/paises/"+nombre,
            {
                method:"DELETE"
            }
        );

        const datos = await respuesta.json();

        if (!respuesta.ok) {

            mensaje.className="error";
            mensaje.textContent = datos.error;

            return;

        }

        mensaje.className="ok";
        mensaje.textContent = datos.mensaje;

        // Limpiar el formulario
        document.getElementById("formEliminar").reset();

        // Volver a la primera página
        offset = 0;

        // Actualizar la tabla
        await listar();

    });

