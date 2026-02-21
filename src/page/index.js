function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  setTimeout(() => modal.classList.add('show'), 10); // fade-in

  // Bloquear scroll pero mantener espacio de la barra
  const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  document.body.style.paddingRight = scrollBarWidth + "px";

  document.body.classList.add("modal-open");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('show'); // fade-out
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
    document.body.classList.remove("modal-open");

    // Limpiar inputs dentro del modal cerrado
    const form = modal.querySelector("form");
    if (form) form.reset();
  }, 300); // coincide con el transition
}

// Botones de navegación
document.getElementById('btn-registro').addEventListener('click', e => {
  e.preventDefault();
  openModal('modal-registro');
});

document.getElementById('btn-login').addEventListener('click', e => {
  e.preventDefault();
  openModal('modal-login');
});

document.getElementById('btn-comenzar').addEventListener('click', e => {
  e.preventDefault();
  openModal('modal-registro');
});

// Cerrar con botón ×
document.getElementById('close-registro').addEventListener('click', () => closeModal('modal-registro'));
document.getElementById('close-login').addEventListener('click', () => closeModal('modal-login'));

// Cerrar al hacer clic en el overlay
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) {
      closeModal(modal.id);
    }
  });
});

// Registro
document.getElementById('registro-form').addEventListener('submit', function(event){
  event.preventDefault();
  const data = {
    nombre: document.getElementById('nombre').value,
    apellido: document.getElementById('apellido').value,
    telefono: document.getElementById('telefono').value,
    email: document.getElementById('email').value,
    contraseña: document.getElementById('contraseña').value
  };
  console.log("Registro:", data);
  alert("Registro enviado correctamente");
  closeModal('modal-registro');
});

// Inicio de sesión
document.getElementById('inicio-sesion-form').addEventListener('submit', function(event){
  event.preventDefault();
  const data = {
    email: document.getElementById('email-login').value,
    contraseña: document.getElementById('contraseña-login').value
  };
  console.log("Login:", data);
  alert("Inicio de sesión correcto");
  closeModal('modal-login');
});

// Toggle de tema (dark mode)
document.getElementById('toggle-theme').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});