
const formulario = document.getElementById("contact-form");

if (formulario) {
  const feedback = document.getElementById("form-feedback");
  const resultado = document.getElementById("presupuesto-resultado");
  const detallePresupuesto = document.getElementById("presupuesto-detalle");
  const precioPresupuesto = document.getElementById("presupuesto-precio");
  const botonReiniciar = document.getElementById("presupuesto-reiniciar");
  const camposConError = ["nombre", "email", "material", "tamano", "cantidad", "privacidad"];
  const preciosBase = { pequena: 15, mediana: 35, grande: 65 };
  const multiplicadoresMaterial = { pla: 1, petg: 1.25, resina: 1.6 };
  const multiplicadoresAcabado = { estandar: 1, pulido: 1.2, pintado: 1.45 };
  const multiplicadoresUrgencia = { normal: 1, urgente: 1.5 };
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const formatoMoneda = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });

  // Mantiene sincronizados el error visible y el estado accesible del campo.
  function establecerError(campo, texto) {
    const control = formulario.elements[campo];
    const mensaje = document.getElementById("error-" + campo);

    if (!control || !mensaje) return;

    mensaje.textContent = texto;
    control.classList.toggle("field-invalid", Boolean(texto));

    if (texto) {
      control.setAttribute("aria-invalid", "true");
    } else {
      control.removeAttribute("aria-invalid");
    }
  }

  function limpiarErrores() {
    camposConError.forEach(function (campo) {
      establecerError(campo, "");
    });
  }

  // Al corregir un campo se retira su error asociado.
  function limpiarErrorAlEditar(event) {
    const campo = event.target.name;

    if (camposConError.includes(campo)) {
      establecerError(campo, "");
    }
  }

  formulario.addEventListener("input", limpiarErrorAlEditar);
  formulario.addEventListener("change", limpiarErrorAlEditar);

  formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    limpiarErrores();

    if (feedback) {
      feedback.textContent = "";
      feedback.className = "";
    }
    if (resultado) resultado.hidden = true;

    const nombre = formulario.elements["nombre"].value.trim();
    const email = formulario.elements["email"].value.trim();
    const material = formulario.elements["material"].value;
    const tamano = formulario.elements["tamano"].value;
    const cantidad = Number(formulario.elements["cantidad"].value);
    const privacidad = formulario.elements["privacidad"].checked;
    const controlesInvalidos = [];

    // Valida todos los campos requeridos antes de calcular el presupuesto.
    function validar(campo, esValido, texto) {
      if (esValido) return;

      establecerError(campo, texto);
      controlesInvalidos.push(formulario.elements[campo]);
    }

    validar("nombre", nombre.length >= 2, "Introduce al menos 2 caracteres.");
    validar("email", formatoEmail.test(email), "Introduce un correo electrónico válido.");
    validar("material", Boolean(material), "Elige un material.");
    validar("tamano", Boolean(tamano), "Elige un tamaño.");
    validar(
      "cantidad",
      Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 100,
      "La cantidad debe ser un número entero entre 1 y 100."
    );
    validar("privacidad", privacidad, "Debes aceptar la política de privacidad.");

    if (controlesInvalidos.length > 0) {
      if (feedback) {
        feedback.textContent = "Revisa los campos marcados.";
        feedback.className = "form-error";
      }
      controlesInvalidos[0].focus();
      return;
    }

    // Aplica las tarifas, multiplicadores y descuentos acordados.
    const descuento = cantidad >= 25 ? 0.2 : cantidad >= 10 ? 0.15 : cantidad >= 5 ? 0.1 : 0;
    const total = preciosBase[tamano]
      * multiplicadoresMaterial[material]
      * multiplicadoresAcabado[formulario.elements["acabado"].value]
      * multiplicadoresUrgencia[formulario.elements["urgencia"].value]
      * cantidad
      * (1 - descuento);
    const precioMinimo = formatoMoneda.format(total * 0.9);
    const precioMaximo = formatoMoneda.format(total * 1.1);
    const etiquetaTamano = formulario.elements["tamano"].selectedOptions[0].textContent;
    const etiquetaMaterial = formulario.elements["material"].selectedOptions[0].textContent;
    const etiquetaAcabado = formulario.elements["acabado"].selectedOptions[0].textContent;
    const etiquetaUrgencia = formulario.elements["urgencia"].selectedOptions[0].textContent;
    const textoDescuento = descuento > 0
      ? " Se aplicó un descuento por cantidad del " + descuento * 100 + " %."
      : "";

    if (detallePresupuesto) {
      detallePresupuesto.textContent = cantidad + (cantidad === 1 ? " pieza" : " piezas")
        + ", tamaño " + etiquetaTamano
        + ", material " + etiquetaMaterial
        + ", acabado " + etiquetaAcabado
        + " y plazo " + etiquetaUrgencia + "."
        + textoDescuento;
    }
    if (precioPresupuesto) {
      precioPresupuesto.textContent = "Entre " + precioMinimo + " y " + precioMaximo;
    }
    if (resultado) resultado.hidden = false;
    if (feedback) {
      feedback.textContent = "La estimación está calculada. Es una simulación académica sin envío real.";
      feedback.className = "form-success";
    }
  });

  // Restablece el formulario y devuelve el foco al primer campo.
  if (botonReiniciar) {
    botonReiniciar.addEventListener("click", function () {
      formulario.reset();
      limpiarErrores();

      if (feedback) {
        feedback.textContent = "";
        feedback.className = "";
      }
      if (detallePresupuesto) detallePresupuesto.textContent = "";
      if (precioPresupuesto) precioPresupuesto.textContent = "";
      if (resultado) resultado.hidden = true;

      formulario.elements["nombre"].focus();
    });
  }
}
