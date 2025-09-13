const form = document.getElementById("update_form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = form.elements["id"].value;
  const nombre = form.elements["nombre"].value; 
  const apellido = form.elements["apellido"].value;      
  const cedula = form.elements["cedula"].value; 
  const tipo = form.elements["tipo"].value;
  const NroDeCuenta = form.elements["NroDeCuenta"].value;
  const monto = form.elements["monto"].value;  

  
if (!cedula.trim()) {
  alert("El campo cédula no puede estar vacío"); 
  return; 
}

  const formData = { nombre,apellido,cedula,tipo,NroDeCuenta,monto }; 
 

  try {
    const response = await fetch(`http://localhost:8080/api/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer secreto123"
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      console.error("Código de error:", response.status);
      throw new Error("Error en la solicitud");
    }

    const result = await response.json();
    console.log(result)

    // Mostrar en pantalla el resultado
    const contenedor = document.getElementById("contenedor") || document.body;
    const p = document.createElement("p");
    p.textContent = `✅ Actualizado ID: ${result.data.id},Nombre nuevo:${result.datos.nombre}, Cédula nueva: ${result.data.cedula}`;
    contenedor.appendChild(p);

  } catch (error) {
    console.error("Error al actualizar:", error);
  }
});
