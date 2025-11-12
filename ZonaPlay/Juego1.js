let palabras = ["gato", "casa", "luna", "sol", "flor"];

let indice = Math.floor(Math.random()*palabras.length); 

let palabra = palabras[indice];

let palabraOculta = [];
for (let i = 0; i < palabra.length; i++) {
    palabraOculta.push("_");
}

let mensaje = document.getElementById("mensaje");
let palabraTexto = document.getElementById("palabraOculta");

palabraTexto.textContent = palabraOculta.join(" ");

function intentar() {
    let input = document.getElementById("letraInput");
    let letra = input.value;
    input.value = "";

    if (letra == "") {
        mensaje.textContent = "Escribe una letra.";
        return;
    }

    let acierto = false;

    for (let i = 0; i < palabra.length; i++) {
        if (palabra[i] == letra) {
            palabraOculta[i] = letra;
            acierto = true;
        }
    }

    palabraTexto.textContent = palabraOculta.join(" ");

    if (acierto) {
        mensaje.textContent = "¡Bien! Esa letra está.";
    } else {
        mensaje.textContent = "Esa letra no está.";
    }

    if (palabraOculta.join("") == palabra) {
        mensaje.textContent = "🎉 ¡Has adivinado la palabra!";
    }
}
