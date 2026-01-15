let palabras = ["viaje", "hotel", "comida", "arbol"];

let btn = document.getElementById("jugar");
if (btn) {
  btn.onclick = iniciar;
} else {
  console.warn("Botón 'jugar' no encontrado.");
}

let palabra = "";
let progreso = [];
let errores = 0;
let maxErrores = 6;

function iniciar() {
  if (btn) btn.disabled = true;

  let parrafo = document.getElementById("palabraAdivinar");
  if (!parrafo) {
    console.warn("Elemento 'palabraAdivinar' no encontrado.");
    return;
  }
  parrafo.innerHTML = "";

  let indice = Math.floor(Math.random() * palabras.length);
  palabra = palabras[indice].toLowerCase();

  progreso = [];
  for (let i = 0; i < palabra.length; i++) {
    progreso.push("_");
    let span = document.createElement("span");
    span.textContent = "_ ";
    parrafo.appendChild(span);
  }

  errores = 0;
  let imagen = document.getElementById("imagenAhorcado");
  if (imagen) imagen.src = "assets/img/ahorcado0.jpg";

  let mensaje = document.getElementById("mensaje");
  if (mensaje) mensaje.innerHTML = "";

  let cont = document.getElementById("letras");
  if (cont) {
    let botones = cont.getElementsByTagName("button");
    for (let j = 0; j < botones.length; j++) {
      botones[j].disabled = false;
      botones[j].onclick = clickLetra;
    }
  }
}

function clickLetra(evt) {
  let boton = this || evt.target;
  boton.disabled = true;
  let letra = boton.innerHTML.toLowerCase();

  if (!palabra) return;

  let acerto = false;
  for (let i = 0; i < palabra.length; i++) {
    if (palabra.charAt(i) === letra) {
      progreso[i] = letra;
      let spans = document
        .getElementById("palabraAdivinar")
        .getElementsByTagName("span");
      if (spans[i]) spans[i].textContent = letra + " ";
      acerto = true;
    }
  }

  if (!acerto) {
    errores = errores + 1;
    let mensaje2 = document.getElementById("mensaje");
    if (mensaje2)
      mensaje2.innerHTML = "Fallaste (" + errores + "/" + maxErrores + ")";
    let imagen2 = document.getElementById("imagenAhorcado");
    if (imagen2) imagen2.src = "assets/img/ahorcado" + errores + ".jpg";
  }

  if (progreso.join("") === palabra) {
    let mensajeG = document.getElementById("mensaje");
    if (mensajeG) mensajeG.textContent = "GANASTE, ¡FELICIDADES!";
    let contL = document.getElementById("letras");
    if (contL) {
      let botones2 = contL.getElementsByTagName("button");
      for (let k = 0; k < botones2.length; k++) botones2[k].disabled = true;
    }
    if (btn) btn.disabled = false;
  }

  if (errores >= maxErrores) {
    let mensajeP = document.getElementById("mensaje");
    if (mensajeP) mensajeP.textContent = "PERDISTE! La palabra era: " + palabra;
    let spansAll = document
      .getElementById("palabraAdivinar")
      .getElementsByTagName("span");
    for (let m = 0; m < palabra.length; m++) {
      if (spansAll[m]) spansAll[m].textContent = palabra.charAt(m) + " ";
    }
    let contL2 = document.getElementById("letras");
    if (contL2) {
      let botones3 = contL2.getElementsByTagName("button");
      for (let n = 0; n < botones3.length; n++) botones3[n].disabled = true;
    }
    if (btn) btn.disabled = false;
  }
}

let contInicial = document.getElementById("letras");
if (contInicial) {
  let botonesInit = contInicial.getElementsByTagName("button");
  for (let p = 0; p < botonesInit.length; p++) {
    botonesInit[p].onclick = clickLetra;
  }
} else {
  console.warn("No se encontraron botones de letras.");
}
