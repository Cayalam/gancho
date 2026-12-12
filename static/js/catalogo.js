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
const agregar = document.querySelector('#agregar-carrito');
const estadoFicha = document.querySelector('#ficha-carrito-estado');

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
  disponibilidad.textContent = coloresDisponibles.some(Boolean) ? '' : avisoStock;
  estadoFicha.textContent = '';
  agregar.disabled = true;
  agregar.onclick = null;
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
      disponibilidad.textContent = coloresDisponibles.includes(color) ? estado : avisoStock;
      estadoFicha.textContent = '';
      agregar.disabled = false;
      agregar.onclick = () => agregarProducto(tarjeta.dataset.modelo, color);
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

const numeroWhatsApp = '573023063853';
const claveCarrito = 'gancho.carrito';
const avisoStock = 'Disponibilidad por confirmar. El dueño confirmará el stock por WhatsApp.';
const formatoCop = new Intl.NumberFormat('es-CO');
const productos = new Map(Array.from(tarjetas, (tarjeta) => {
  const [precio, stock] = tarjeta.querySelectorAll('.detalle data');
  return [tarjeta.dataset.modelo, {
    nombre: tarjeta.querySelector('h2').textContent,
    precio: Number(precio.value),
    stock: stock ? Number(stock.value) : Infinity,
    colores: tarjeta.dataset.colores.split(' '),
    disponibles: tarjeta.dataset.coloresDisponibles.split(' '),
  }];
}));

const carrito = document.querySelector('#carrito');
const accesoCarrito = document.querySelector('#acceso-carrito');
const tituloCarrito = document.querySelector('#titulo-carrito');
const lista = document.querySelector('#carrito-productos');
const estadoCarrito = document.querySelector('#carrito-estado');
const pedir = document.querySelector('#pedir-whatsapp');
const whatsappConfigurado = /^[1-9][0-9]{6,14}$/.test(numeroWhatsApp);
const lineas = cargarCarrito();

function enCop(valor) {
  return `$${formatoCop.format(valor)} COP`;
}

function cantidadDelModelo(lineas, modelo) {
  return lineas.reduce((suma, linea) => suma + (linea.modelo === modelo ? linea.cantidad : 0), 0);
}

function cargarCarrito() {
  const recuperadas = [];
  try {
    const guardadas = JSON.parse(localStorage.getItem(claveCarrito));
    if (!Array.isArray(guardadas)) return recuperadas;
    for (const linea of guardadas) {
      const producto = productos.get(linea?.modelo);
      if (!producto?.colores.includes(linea.color) ||
          !Number.isSafeInteger(linea.cantidad) || linea.cantidad < 1 ||
          recuperadas.some(({ modelo, color }) => modelo === linea.modelo && color === linea.color)) continue;
      const resto = producto.stock - cantidadDelModelo(recuperadas, linea.modelo);
      if (resto > 0) {
        recuperadas.push({ modelo: linea.modelo, color: linea.color, cantidad: Math.min(resto, linea.cantidad) });
      }
    }
  } catch {
    // El carrito sigue disponible durante la visita si el almacenamiento falla.
  }
  return recuperadas;
}

function actualizarCantidad(modelo, color, cantidad, estado) {
  const producto = productos.get(modelo);
  const indice = lineas.findIndex((linea) => linea.modelo === modelo && linea.color === color);
  const anterior = lineas[indice]?.cantidad ?? 0;
  if (cantidadDelModelo(lineas, modelo) - anterior + cantidad > producto.stock) {
    estado.textContent = `Hay ${producto.stock} unidades de ${producto.nombre} entre todos sus colores.`;
    return false;
  }
  if (cantidad === 0) {
    lineas.splice(indice, 1);
  } else if (indice === -1) {
    lineas.push({ modelo, color, cantidad });
  } else {
    lineas[indice].cantidad = cantidad;
  }
  estado.textContent = cantidad === 0
    ? `Retiraste ${producto.nombre} · ${nombresColores[color]}.`
    : `${producto.nombre} · ${nombresColores[color]}. Cantidad en el carrito: ${cantidad}.`;
  try {
    localStorage.setItem(claveCarrito, JSON.stringify(lineas));
  } catch {
    estado.textContent += ' El navegador no pudo guardar el carrito para la próxima visita.';
  }
  mostrarCarrito();
  return true;
}

function agregarProducto(modelo, color) {
  const linea = lineas.find((linea) => linea.modelo === modelo && linea.color === color);
  actualizarCantidad(modelo, color, (linea?.cantidad ?? 0) + 1, estadoFicha);
}

function totalProductos() {
  return lineas.reduce((suma, linea) => suma + productos.get(linea.modelo).precio * linea.cantidad, 0);
}

function mostrarCarrito() {
  lista.replaceChildren();
  for (const { modelo, color, cantidad } of lineas) {
    const producto = productos.get(modelo);
    const descripcion = `${producto.nombre} · ${nombresColores[color]}`;
    const fila = document.createElement('li');
    const titulo = document.createElement('h3');
    titulo.textContent = descripcion;
    const precios = document.createElement('p');
    precios.textContent = `Precio unitario ${enCop(producto.precio)} · Subtotal ${enCop(producto.precio * cantidad)}`;
    fila.append(titulo, precios);
    if (!producto.disponibles.includes(color)) {
      const aviso = document.createElement('p');
      aviso.textContent = avisoStock;
      fila.append(aviso);
    }
    const controles = document.createElement('div');
    controles.className = 'carrito-controles';
    const unidades = document.createElement('span');
    unidades.textContent = `Cantidad: ${cantidad}`;
    controles.append(unidades);
    for (const [texto, accion, siguiente] of [
      ['−', 'Reducir cantidad de', cantidad - 1],
      ['+', 'Aumentar cantidad de', cantidad + 1],
      ['Retirar', 'Retirar', 0],
    ]) {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.textContent = texto;
      const etiqueta = `${accion} ${descripcion}`;
      boton.setAttribute('aria-label', etiqueta);
      boton.disabled = texto === '−' && cantidad === 1;
      boton.addEventListener('click', () => {
        if (!actualizarCantidad(modelo, color, siguiente, estadoCarrito)) return;
        const reemplazo = Array.from(lista.querySelectorAll('button')).find(
          (control) => !control.disabled && control.getAttribute('aria-label') === etiqueta,
        );
        (reemplazo ?? tituloCarrito).focus();
      });
      controles.append(boton);
    }
    fila.append(controles);
    lista.append(fila);
  }
  document.querySelector('#carrito-cantidad').textContent =
    `(${lineas.reduce((suma, linea) => suma + linea.cantidad, 0)})`;
  document.querySelector('#carrito-total').textContent = enCop(totalProductos());
  document.querySelector('#carrito-vacio').hidden = lineas.length > 0;
  pedir.disabled = !whatsappConfigurado || lineas.length === 0;
}

pedir.addEventListener('click', () => {
  const resumen = lineas.map(({ modelo, color, cantidad }) =>
    `- ${productos.get(modelo).nombre} · ${nombresColores[color]} × ${cantidad}`);
  const mensaje = ['¡Hola, Gancho! Quiero hacer este pedido:', ...resumen,
    '', `Total de productos: ${enCop(totalProductos())}`].join('\n');
  window.open(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener,noreferrer');
});

document.querySelector('#whatsapp-sin-numero').hidden = whatsappConfigurado;
mostrarCarrito();
carrito.hidden = false;
accesoCarrito.hidden = false;
