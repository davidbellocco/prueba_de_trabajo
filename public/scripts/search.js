async function cargarDatosPorCampo(valor, tipo) {
  const contenedor = document.getElementById("data_id");
  contenedor.innerHTML = ""; // Limpiar contenido

  try {
    const response = await fetch("/api/lista", {
      headers: {
        Authorization: "Bearer secreto123",
      },
    });
    if (!response.ok) throw new Error("Error en la solicitud");

    const result = await response.json();

    // Elegir qué campo comparar: "id" o "cedula"
    const encontrado = result.filter((item) => item[tipo] === valor);
    if (encontrado.length === 0) {
      contenedor.textContent = "No se encontró ningún resultado.";
    } else {
      encontrado.forEach((encontrado) => {
        const p = document.createElement("p");
        p.textContent = `
          Nombre: ${encontrado.nombre} , 
          Apellido:${encontrado.apellido} ,
          DNI: ${encontrado.cedula} ,
          Tipo: ${encontrado.tipo} ,
          NroDeCuenta: ${encontrado.NroDeCuenta} ,
          
        `;
        
        contenedor.appendChild(p);
      });
    }
  } catch (error) {
    contenedor.textContent = "Error al cargar los datos";
    console.error(error);
  }
}

const form = document.getElementById("find-id");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const valor = form.elements["valor"].value.trim();
  const tipo = form.elements["tipo"].value;
  if (valor) {
    cargarDatosPorCampo(valor, tipo);
  }
});
