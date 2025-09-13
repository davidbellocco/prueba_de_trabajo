let currentPage = 1;
const limit = 5; // cantidad por página

async function cargarUsuarios(page = 1) {
  try {
    const response = await fetch(`http://localhost:8080/api/pag?page=${page}&limit=${limit}`, {
      headers: {
        "Authorization": "Bearer secreto123"
      }
    });

    if (!response.ok) throw new Error("Error en la solicitud");

    const result = await response.json();

    // Limpiar contenedor
    const contenedor = document.getElementById("contenedor_paginado");
    const template = document.getElementById("user-template");
    contenedor.innerHTML = "";

    // Mostrar usuarios
    result.data.forEach(user => {
  // Clonar el template
  const clone = template.content.cloneNode(true);

  // Rellenar los datos
  clone.querySelector(".id").textContent = user.id;
  clone.querySelector(".nombre").textContent = user.nombre;
  clone.querySelector(".apellido").textContent = user.apellido;
  clone.querySelector(".cedula").textContent = user.cedula;
  clone.querySelector(".tipo").textContent = user.tipo;
  clone.querySelector(".nro").textContent = user.NroDeCuenta;
  clone.querySelector(".monto").textContent = user.monto;

  // Insertar en el contenedor
  contenedor.appendChild(clone);
});

    // Actualizar estado de botones
    document.getElementById("prevBtn").disabled = (result.page === 1);
    document.getElementById("nextBtn").disabled = (result.page === result.totalPages);

    // Guardar página actual
    currentPage = result.page;

  } catch (error) {
    console.error("Error al cargar usuarios:", error);
  }
}

// Botones
document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) cargarUsuarios(currentPage - 1);
});

document.getElementById("nextBtn").addEventListener("click", () => {
  cargarUsuarios(currentPage + 1);
});

// Cargar primera página al inicio
cargarUsuarios();