const form = document.getElementById("destroy-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = form.elements[0].value; 

  if (!id.trim()) {
    alert("El campo ID no puede estar vacío");
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/api/destroy/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": "Bearer secreto123"
      }
    });

    if (!response.ok) {
      console.error("Código de error:", response.status);
      throw new Error("Error en la solicitud");
    }

    const result = await response.json();
    console.log(result);

    // Mostrar en pantalla el resultado
    const contenedor = document.getElementById("contenedor") || document.body;
    const p = document.createElement("p");
    p.textContent = `🗑️ Eliminado ID: ${result.id || id}`;
    contenedor.appendChild(p);

  } catch (error) {
    console.error("Error al eliminar:", error);
  }
});
