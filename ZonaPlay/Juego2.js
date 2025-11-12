let numeroSecreto = Math.floor(Math.random() * 100) + 1;
const input = document.getElementById("guess");
const botonComprobar = document.getElementById("check");
const botonReiniciar = document.getElementById("reset");
const mensaje = document.getElementById("message");

botonComprobar.addEventListener("click", () => {
  const intento = Number(input.value);

  if (!intento) {
    mensaje.textContent = "Por favor, escribe un número válido.";
    return;
  }

  if (intento === numeroSecreto) {
    mensaje.textContent = `¡Correcto! El número era ${numeroSecreto}.`;
    mensaje.style.color = "#4CAF50";
  } else if (intento < numeroSecreto) {
    mensaje.textContent = "Demasiado bajo. Intenta con un número mayor.";
    mensaje.style.color = "#ff9800";
  } else {
    mensaje.textContent = "Demasiado alto. Intenta con un número menor.";
    mensaje.style.color = "#ff5722";
  }
});

botonReiniciar.addEventListener("click", () => {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  mensaje.textContent = "";
  input.value = "";
});