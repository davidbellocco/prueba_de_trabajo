async function cargarDatos(url) {
    const contenedor = document.getElementById("muestra");
    contenedor.innerHTML = ""; // Limpiar contenido anterior

    // Capturar datos del formulario
    const form = document.getElementById("form_cliente");
    const formData = {
        nombre: form.elements["nombre"].value,
        apellido: form.elements["apellido"].value,
        cedula: form.elements["cedula"].value,
        tipo: form.elements["tipo"].value,
        NroDeCuenta: form.elements["NroDeCuenta"].value,
        monto: form.elements["monto"].value
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer secreto123'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) throw new Error("Error en la solicitud");
       

        const result = await response.json();
        const datos = Array.isArray(result) ? result : [result.datos]
      

        // Mostrar los resultados en el contenedor
        datos.forEach((item) => {
            const p = document.createElement("p");
            p.className="mi_clase"
            p.textContent = `ID: ${item.id}, Nombre: ${item.nombre} , Apellido: ${item.apellido}, Cédula: ${item.cedula}, Tipo: ${item.tipo}, NroDeCuenta: ${item.NroDeCuenta}, Monto: ${item.monto}`;
            contenedor.appendChild(p);
          });
       
    } catch (error) {
        contenedor.textContent = "Error al cargar los datos";
        console.error("Error al enviar datos:", error);
    }
}

document.getElementById("form_cliente").addEventListener("submit", function (event) {
    event.preventDefault(); 
    cargarDatos("http://localhost:8080/api/user"); 
});

document.getElementById("btn_limpiar").addEventListener("click", function () {
    document.getElementById("form_cliente").reset();  
    document.getElementById("muestra").innerHTML = ""; 
});