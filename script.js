const formRegistro = document.querySelector("#formRegistro");
const nombre = document.querySelector("#nombre");
const email = document.querySelector("#email");
const mensajeRegistro = document.querySelector("#mensajeRegistro");

formRegistro.addEventListener("submit", function (e) {
  e.preventDefault();

  if (nombre.value === "" || email.value === "") {
    mensajeRegistro.textContent = "Completá tu nombre y tu email.";
    mensajeRegistro.className = "mt-3 mb-0 text-danger";
  } else if (!email.value.includes("@")) {
    mensajeRegistro.textContent = "El email no es válido.";
    mensajeRegistro.className = "mt-3 mb-0 text-danger";
  } else {
    mensajeRegistro.textContent = "¡Listo, " + nombre.value + "! Ya creaste tu perfil.";
    mensajeRegistro.className = "mt-3 mb-0 text-success";
    formRegistro.reset();
  }
});
