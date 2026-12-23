
const formulario = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

formulario.addEventListener("submit", function (event) {

  event.preventDefault();

  const nombre = formulario.elements["nombre"].value.trim();
  const email = formulario.elements["email"].value.trim();
  const mensaje = formulario.elements["mensaje"].value.trim();

  feedback.textContent = "";
  feedback.className = "";

  if (nombre === "") {
    mostrarError("Por favor, introduce tu nombre.");
    return;
  }

  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatoEmail.test(email)) {
    mostrarError("Por favor, introduce un correo electrónico válido.");
    return;
  }

  if (mensaje === "") {
    mostrarError("Por favor, escribe tu mensaje.");
    return;
  }

  feedback.textContent =
    "¡Gracias, " + nombre + "! El formulario se ha validado correctamente.";

  feedback.className = "form-success";

  formulario.reset();
});


function mostrarError(texto) {
  feedback.textContent = texto;
  feedback.className = "form-error";
}
