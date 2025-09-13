async function cargarDatos(url) {
    const contenedor = document.getElementById("contenedor");
    const limpiar =document.getElementById("limpiar")
    contenedor.innerHTML = ""; // Limpiar
  
    try {
      const response = await fetch(url, {
               method: 'POST',
               headers: {
                 'Content-Type': 'application/json',
                 'Authorization': 'Bearer secreto123'
               },
               body: JSON.stringify(formData)
             });
      if (!response.ok) {
        console.error("Código de error:", response.status);
        throw new Error("Error en la solicitud");
      }
      
      const result = await response.json();
  
      result.forEach((item) => {
        const p = document.createElement("p");
        p.textContent = `creado ID: ${item.id}, Nombre: ${item.nombre} , Apellido:${item.apellido}, Cedula: ${item.cedula}, Tipo: ${item.tipo}`;
        contenedor.appendChild(p);
      });
    } catch (error) {
      contenedor.textContent = "Error al cargar los datos";
      console.error(error);
    }
  }
  
cargarDatos("http://localhost:8080/lista/"); 
  