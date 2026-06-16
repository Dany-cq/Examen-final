// ===============================
// VALIDACIÓN DE FORMULARIOS
// ===============================
function validarFormulario(formId, tablaId, alertaId) {
  const form = document.getElementById(formId);
  const tabla = document.getElementById(tablaId).querySelector('tbody');
  const alerta = document.getElementById(alertaId);

  form.addEventListener('submit', e => {
    e.preventDefault();

    let email = form.querySelector('#email').value.trim();
    let mensaje = form.querySelector('#mensaje').value.trim();

    if (email === "" || mensaje === "") {
      alerta.className = "alert alert-warning mt-3";
      alerta.textContent = "⚠️ Todos los campos son obligatorios";
      alerta.classList.remove("d-none");
      return;
    }

    // Validación básica de email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      alerta.className = "alert alert-danger mt-3";
      alerta.textContent = "❌ Formato de correo inválido";
      alerta.classList.remove("d-none");
      return;
    }

    // Agregar registro a la tabla dinámica
    const row = tabla.insertRow();
    row.insertCell(0).textContent = email;
    row.insertCell(1).textContent = mensaje;

    // ✅ Alert llamativo de confirmación
    alerta.className = "alert alert-success mt-3";
    alerta.textContent = "✅ ¡Tu mensaje fue enviado correctamente!";
    alerta.classList.remove("d-none");

    form.reset();
  });
}

// ===============================
// TABLA DINÁMICA CON FILTRO
// ===============================
function filtrarTabla(tablaId, filtroId) {
  const filtro = document.getElementById(filtroId);
  const tabla = document.getElementById(tablaId).querySelector('tbody');

  filtro.addEventListener('keyup', () => {
    const texto = filtro.value.toLowerCase();
    Array.from(tabla.rows).forEach(row => {
      const contenido = row.textContent.toLowerCase();
      row.style.display = contenido.includes(texto) ? "" : "none";
    });
  });
}

// ===============================
// ANIMACIONES INTERACTIVAS
// ===============================
function animarBotones() {
  const botones = document.querySelectorAll('.btn');
  botones.forEach(btn => {
    btn.addEventListener('mouseover', () => {
      btn.classList.add('shadow-lg');
    });
    btn.addEventListener('mouseout', () => {
      btn.classList.remove('shadow-lg');
    });
  });
}

// ===============================
// INICIALIZACIÓN GLOBAL
// ===============================
document.addEventListener('DOMContentLoaded', () => {
  // Activar validación en contacto.html
  if (document.getElementById('contactForm')) {
    validarFormulario('contactForm', 'tabla', 'alerta');
  }

  // Activar filtro dinámico si existe
  if (document.getElementById('filtro')) {
    filtrarTabla('tabla', 'filtro');
  }

  // Animaciones en botones
  animarBotones();
});
