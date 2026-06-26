// Selección de elementos del DOM
const formulario = document.querySelector("#formulario");
const inputNombre = document.querySelector("#nombre");
const inputEdad = document.querySelector("#edad");
const mensaje = document.querySelector("#mensaje");


function validarFormulario(event) {

  event.preventDefault();

  
  const nombre = inputNombre.value.trim();
  const edad = Number(inputEdad.value);

  
  mensaje.classList.remove("positivo", "negativo");

  if (nombre === "") {
    mensaje.textContent = "⚠️ Por favor ingresá tu nombre.";
    mensaje.classList.add("negativo");
    return;
  }


  if (edad >= 18) {
    mensaje.textContent = `✅ Bienvenido, ${nombre}, tienes acceso al evento.`;
    mensaje.classList.add("positivo");
  } else {
    mensaje.textContent = `❌ Lo sentimos, ${nombre}, debes ser mayor de edad.`;
    mensaje.classList.add("negativo");
  }
}

formulario.addEventListener("submit", validarFormulario);