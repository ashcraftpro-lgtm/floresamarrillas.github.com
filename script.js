const video = document.getElementById('video');
const preguntasDiv = document.getElementById('preguntas');
const pregunta1Div = document.getElementById('pregunta1');
const pregunta2Div = document.getElementById('pregunta2');
const mensajeError = document.getElementById('mensajeError');
const contenedorCorazones = document.getElementById('corazones');

function verificarRespuesta1() {
  const respuesta = document.getElementById('respuesta1').value.trim().toLowerCase();
  if(respuesta === "yo") {
    pregunta1Div.style.display = "none";
    pregunta2Div.style.display = "block";
    mensajeError.style.display = "none";
  } else {
    mensajeError.textContent = "Respuesta incorrecta. Intenta otra vez.";
    mensajeError.style.display = "block";
  }
}

function verificarRespuesta2() {
  const respuesta = document.getElementById('respuesta2').value.trim().toLowerCase();
  if(respuesta === "britney") {
    preguntasDiv.style.display = "none";
    video.style.display = "block";
    contenedorCorazones.style.display = "block";
    iniciarCorazones();
  } else {
    mensajeError.textContent = "Nombre incorrecto. Intenta otra vez.";
    mensajeError.style.display = "block";
  }
}

function iniciarCorazones() {
  function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.innerHTML = '❤️';

    corazon.style.left = Math.random() * 100 + 'vw';
    corazon.style.fontSize = (Math.random() * 30 + 10) + 'px';
    corazon.style.opacity = Math.random() * 0.5 + 0.5;
    const duration = Math.random() * 5 + 5;
    corazon.style.animationDuration = duration + 's';
    const offsetX = Math.random() * 20 - 10;
    corazon.style.setProperty('--offsetX', offsetX + 'px');

    contenedorCorazones.appendChild(corazon);

    setTimeout(() => corazon.remove(), duration * 1000);
  }

  setInterval(crearCorazon, 80);
}