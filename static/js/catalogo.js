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

function abrirFicha(tarjeta, boton) {
  const principal = tarjeta.querySelector('img');
  const [precioTarjeta, totalTarjeta] = tarjeta.querySelectorAll('.detalle p');
  const coloresDisponibles = tarjeta.dataset.coloresDisponibles.split(' ');
  nombre.textContent = boton.textContent;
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
}

for (const tarjeta of tarjetas) {
  const titulo = tarjeta.querySelector('h2');
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'abrir-ficha';
  boton.textContent = titulo.textContent;
  boton.setAttribute('aria-haspopup', 'dialog');
  titulo.replaceChildren(boton);
  boton.addEventListener('click', () => abrirFicha(tarjeta, boton));
}

modelo.value = '';
modelo.addEventListener('change', filtrarPorModelo);
filtrarPorModelo();
document.querySelector('#filtro-modelo').hidden = false;
