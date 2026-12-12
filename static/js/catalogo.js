const modelo = document.querySelector('#modelo');
const tarjetas = document.querySelectorAll('.tarjeta');
const resultado = document.querySelector('#resultado-filtro');
const ficha = document.querySelector('#ficha');
const foto = document.querySelector('#ficha-foto');
const nombre = document.querySelector('#ficha-nombre');
const precio = document.querySelector('#ficha-precio');
const total = document.querySelector('#ficha-total');
const muestras = document.querySelector('#ficha-muestras');
const colorActual = document.querySelector('#ficha-color');
const disponibilidad = document.querySelector('#ficha-disponibilidad');

const nombresColores = {
  beige: 'Beige',
  blanco: 'Blanco',
  lila: 'Lila',
  marron: 'Marrón',
  negro: 'Negro',
  rojo: 'Rojo',
  rosa: 'Rosa',
};

function filtrarPorModelo() {
  let visibles = 0;
  for (const tarjeta of tarjetas) {
    tarjeta.hidden = modelo.value !== '' && tarjeta.dataset.modelo !== modelo.value;
    visibles += Number(!tarjeta.hidden);
  }
  resultado.textContent = visibles === 1 ? '1 modelo' : `${visibles} modelos`;
}

function abrirFicha(tarjeta) {
  const principal = tarjeta.querySelector('img');
  const [precioTarjeta, totalTarjeta] = tarjeta.querySelectorAll('.detalle p');
  const coloresDisponibles = tarjeta.dataset.coloresDisponibles.split(' ');
  nombre.textContent = tarjeta.querySelector('h2').textContent;
  precio.textContent = precioTarjeta.textContent;
  total.textContent = totalTarjeta.textContent;
  foto.src = principal.src;
  foto.alt = principal.alt;
  colorActual.textContent = '';
  disponibilidad.textContent = coloresDisponibles.some(Boolean) ? '' : 'Disponibilidad por confirmar';
  muestras.replaceChildren();

  for (const color of tarjeta.dataset.colores.split(' ')) {
    const nombreColor = nombresColores[color];
    const estado = coloresDisponibles.includes(color) ? 'Disponible' : 'Disponibilidad por confirmar';
    const muestra = document.createElement('button');
    muestra.type = 'button';
    muestra.className = 'muestra';
    muestra.dataset.color = color;
    muestra.setAttribute('aria-pressed', 'false');
    muestra.title = `${nombreColor} · ${estado}`;
    muestra.setAttribute('aria-label', muestra.title);
    muestra.addEventListener('click', () => {
      muestras.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      muestra.setAttribute('aria-pressed', 'true');
      foto.src = `img/bolsos/${tarjeta.dataset.modelo}-${color}.png`;
      foto.alt = `Bolso ${nombre.textContent} en color ${nombreColor.toLowerCase()}`;
      colorActual.textContent = `Color: ${nombreColor}`;
      disponibilidad.textContent = estado;
    });
    muestras.append(muestra);
  }
  ficha.showModal();
  programarRotacion();
}

for (const tarjeta of tarjetas) {
  const titulo = tarjeta.querySelector('h2');
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'abrir-ficha';
  boton.textContent = titulo.textContent;
  boton.setAttribute('aria-haspopup', 'dialog');
  titulo.replaceChildren(boton);
  boton.addEventListener('click', () => abrirFicha(tarjeta));
}

const destacados = document.querySelector('.destacados');
const panel = destacados.querySelector('.destacados-panel');
const diapositivas = destacados.querySelectorAll('.destacado');
const indicadores = destacados.querySelectorAll('.destacado-indicadores button');
const botonRotacion = destacados.querySelector('.destacado-rotacion');
let diapositivaActiva = 0;
let rotacionActiva = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let punteroDentro = false;
let focoDentro = false;
let temporizador;

function programarRotacion() {
  clearTimeout(temporizador);
  const puedeAvanzar = rotacionActiva && !punteroDentro && !focoDentro && !ficha.open && !document.hidden;
  panel.setAttribute('aria-live', puedeAvanzar ? 'off' : 'polite');
  if (puedeAvanzar) {
    temporizador = setTimeout(() => mostrarDestacado(diapositivaActiva + 1), 5000);
  }
}

function actualizarRotacion() {
  botonRotacion.textContent = rotacionActiva ? 'Pausar' : 'Reanudar';
  programarRotacion();
}

function mostrarDestacado(indice) {
  diapositivas[diapositivaActiva].hidden = true;
  indicadores[diapositivaActiva].removeAttribute('aria-current');
  diapositivaActiva = (indice + diapositivas.length) % diapositivas.length;
  diapositivas[diapositivaActiva].hidden = false;
  indicadores[diapositivaActiva].setAttribute('aria-current', 'true');
  programarRotacion();
}

for (const [indice, diapositiva] of diapositivas.entries()) {
  const tarjeta = Array.from(tarjetas).find(({ dataset }) => dataset.modelo === diapositiva.dataset.modelo);
  diapositiva.querySelector('.destacado-ficha').addEventListener('click', () => abrirFicha(tarjeta));
  indicadores[indice].addEventListener('click', () => mostrarDestacado(indice));
}

destacados.querySelector('.anterior').addEventListener('click', () => mostrarDestacado(diapositivaActiva - 1));
destacados.querySelector('.siguiente').addEventListener('click', () => mostrarDestacado(diapositivaActiva + 1));
botonRotacion.addEventListener('click', () => {
  rotacionActiva = !rotacionActiva;
  actualizarRotacion();
});
destacados.addEventListener('pointerenter', (evento) => {
  if (evento.pointerType === 'mouse') {
    punteroDentro = true;
    programarRotacion();
  }
});
destacados.addEventListener('pointerleave', (evento) => {
  if (evento.pointerType === 'mouse') {
    punteroDentro = false;
    programarRotacion();
  }
});
destacados.addEventListener('focusin', (evento) => {
  focoDentro = evento.target.matches(':focus-visible');
  programarRotacion();
});
destacados.addEventListener('focusout', (evento) => {
  focoDentro = destacados.contains(evento.relatedTarget) && evento.relatedTarget.matches(':focus-visible');
  programarRotacion();
});
ficha.addEventListener('close', programarRotacion);
document.addEventListener('visibilitychange', programarRotacion);
destacados.hidden = false;
actualizarRotacion();

modelo.value = '';
modelo.addEventListener('change', filtrarPorModelo);
filtrarPorModelo();
document.querySelector('#filtro-modelo').hidden = false;
