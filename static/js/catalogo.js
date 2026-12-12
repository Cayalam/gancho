import { agregarProducto, avisoStock, iniciarCarrito } from './carrito.js';
import { cargarTienda, enCop, mostrarFotoPublica } from './datos.js';
import { crearDestacados, mostrarContacto, mostrarTienda } from './vistas.js';

const estadoTienda = document.querySelector('#estado-tienda');
let datos;
try {
  datos = await cargarTienda();
  if (!datos.contacto) throw new Error('Falta el contacto de la tienda.');
  mostrarContacto(datos.contacto);
  estadoTienda.hidden = true;
} catch (error) {
  estadoTienda.textContent = 'No pudimos cargar la tienda. Recarga la página para intentarlo de nuevo.';
  throw error;
}

const modelo = document.querySelector('#modelo');
const tarjetas = mostrarTienda(datos.productos);
const resultado = document.querySelector('#resultado-filtro');
const ficha = document.querySelector('#ficha');
const foto = document.querySelector('#ficha-foto');
const nombre = document.querySelector('#ficha-nombre');
const precio = document.querySelector('#ficha-precio');
const total = document.querySelector('#ficha-total');
const muestras = document.querySelector('#ficha-muestras');
const colorActual = document.querySelector('#ficha-color');
const disponibilidad = document.querySelector('#ficha-disponibilidad');
const agregar = document.querySelector('#agregar-carrito');
const estadoFicha = document.querySelector('#ficha-carrito-estado');

function filtrarPorModelo() {
  let visibles = 0;
  for (const tarjeta of tarjetas) {
    tarjeta.hidden = modelo.value !== '' && tarjeta.dataset.modelo !== modelo.value;
    visibles += Number(!tarjeta.hidden);
  }
  resultado.textContent = visibles === 1 ? '1 modelo' : `${visibles} modelos`;
}

function abrirFicha(tarjeta) {
  const id = tarjeta.dataset.modelo;
  const producto = datos.productos.get(id);
  nombre.textContent = producto.nombre;
  precio.textContent = enCop(producto.precio);
  total.textContent = `Disponibles: ${producto.stock} bolsos`;
  mostrarFotoPublica(foto, id, producto.principal, producto.alt);
  colorActual.textContent = '';
  disponibilidad.textContent = producto.stock ? '' : 'Agotado';
  estadoFicha.textContent = '';
  agregar.disabled = true;
  agregar.onclick = null;
  muestras.replaceChildren();

  for (const [color, variante] of Object.entries(producto.variantes)) {
    const nombreColor = variante.nombre;
    const estado = producto.stock === 0 ? 'Agotado' : variante.disponible ? 'Disponible' : avisoStock;
    const muestra = document.createElement('button');
    muestra.type = 'button';
    muestra.className = 'muestra';
    muestra.dataset.color = color;
    if (color.length > 10) {
      muestra.classList.add('muestra-con-texto');
      muestra.textContent = nombreColor;
    }
    muestra.setAttribute('aria-pressed', 'false');
    muestra.title = `${nombreColor} · ${estado}`;
    muestra.setAttribute('aria-label', muestra.title);
    muestra.addEventListener('click', () => {
      muestras.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      muestra.setAttribute('aria-pressed', 'true');
      mostrarFotoPublica(foto, id, variante.foto, `Bolso ${nombre.textContent} en color ${nombreColor.toLowerCase()}`);
      colorActual.textContent = `Color: ${nombreColor}`;
      disponibilidad.textContent = estado;
      estadoFicha.textContent = '';
      agregar.disabled = producto.stock === 0;
      agregar.onclick = () => agregarProducto(id, color, estadoFicha);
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
const diapositivas = crearDestacados(datos.productos, destacados);
const indicadores = destacados.querySelectorAll('.destacado-indicadores button');
const botonRotacion = destacados.querySelector('.destacado-rotacion');
let diapositivaActiva = 0;
let rotacionActiva = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let punteroDentro = false;
let focoDentro = false;
let temporizador;

function programarRotacion() {
  clearTimeout(temporizador);
  const puedeAvanzar = diapositivas.length > 1 && rotacionActiva && !punteroDentro && !focoDentro && !ficha.open && !document.hidden;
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
destacados.hidden = diapositivas.length === 0;
actualizarRotacion();

modelo.value = '';
modelo.addEventListener('change', filtrarPorModelo);
filtrarPorModelo();
document.querySelector('#filtro-modelo').hidden = false;
iniciarCarrito(datos);
