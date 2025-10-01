// Modal para agregar nueva tarea
  const modal = document.getElementById("taskModal");
  const btnOpen = document.getElementById("btnOpenModal");
  const btnClose = document.getElementById("btnCloseModal");

  btnOpen.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });

  btnClose.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  });

  // Cerrar modal haciendo click en fondo oscuro
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });

  // Abrir modal de edición
document.querySelectorAll('.edit-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.id;
    const nombre = btn.dataset.nombre;
    const descripcion = btn.dataset.descripcion;
    const estado = btn.dataset.estado;

    // Rellenar el formulario del modal
    document.getElementById('editTaskId').value = id;
    document.getElementById('editTaskNombre').value = nombre;
    document.getElementById('editTaskDescripcion').value = descripcion;

    document.querySelectorAll('#editTaskForm input[name="estado"]').forEach(radio => {
      radio.checked = (radio.value === estado);
    });

    // Definir action del form
    const form = document.getElementById('editTaskForm');
    form.action = `/tasks/${id}/edit`;

    // Mostrar modal
    document.getElementById('editTaskModal').classList.remove('hidden');
    document.getElementById('editTaskModal').classList.add('flex');
  });
});

// Cerrar modal de edición
function closeEditModal() {
  document.getElementById('editTaskModal').classList.add('hidden');
  document.getElementById('editTaskModal').classList.remove('flex');
}

