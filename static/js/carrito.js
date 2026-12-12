import { cargarTienda, enCop, formatoWhatsapp } from './datos.js';
import { mostrarContacto } from './vistas.js';

export const avisoStock = 'Disponibilidad por confirmar. El dueño confirmará el stock por WhatsApp.';
const claveCarrito = 'gancho.carrito';
const carrito = document.querySelector('#carrito');
const acceso = document.querySelector('#acceso-carrito');
const tituloCarrito = document.querySelector('#titulo-carrito');
const lista = document.querySelector('#carrito-productos');
const estado = document.querySelector('#carrito-estado');
const pedir = document.querySelector('#pedir-whatsapp');
let productos;
let numeroWhatsApp;
let lineas;
let consultando = false;
let revisando = false;

function datosLinea(modelo, color) {
  const producto = productos.get(modelo);
  const variante = producto?.variantes[color];
  return {
    nombre: producto?.nombre, color: variante?.nombre, precio: producto?.precio,
    stock: producto?.stock, disponible: variante?.disponible,
  };
}

function cargarCarrito() {
  const recuperadas = [];
  try {
    const guardadas = JSON.parse(localStorage.getItem(claveCarrito));
    if (!Array.isArray(guardadas)) return recuperadas;
    for (const linea of guardadas) {
      if (typeof linea?.modelo !== 'string' || typeof linea.color !== 'string' ||
          !Number.isSafeInteger(linea.cantidad) || linea.cantidad < 1 ||
          recuperadas.some(({ modelo, color }) => modelo === linea.modelo && color === linea.color)) continue;
      recuperadas.push({
        modelo: linea.modelo, color: linea.color, cantidad: linea.cantidad,
        visto: linea.visto ?? datosLinea(linea.modelo, linea.color),
      });
    }
  } catch {
    // El carrito sigue disponible durante la visita si el almacenamiento falla.
  }
  return recuperadas;
}

function guardarCarrito() {
  try {
    localStorage.setItem(claveCarrito, JSON.stringify(lineas));
  } catch {
    estado.textContent += ' El navegador no pudo guardar el carrito para la próxima visita.';
  }
}

function cantidadDelModelo(modelo) {
  return lineas.reduce((suma, linea) => suma + (linea.modelo === modelo ? linea.cantidad : 0), 0);
}

function actualizarCantidad(modelo, color, cantidad, aviso) {
  if (consultando) return false;
  const actual = datosLinea(modelo, color);
  const indice = lineas.findIndex((linea) => linea.modelo === modelo && linea.color === color);
  const anterior = lineas[indice]?.cantidad ?? 0;
  if (cantidad > anterior && (!actual.color || cantidadDelModelo(modelo) - anterior + cantidad > actual.stock)) {
    aviso.textContent = actual.color
      ? `Hay ${actual.stock} unidades de ${actual.nombre} entre todos sus colores.`
      : 'El modelo o color ya no está disponible.';
    return false;
  }
  if (cantidad === 0) {
    lineas.splice(indice, 1);
  } else if (indice === -1) {
    lineas.push({ modelo, color, cantidad, visto: actual });
  } else {
    lineas[indice].cantidad = cantidad;
  }
  aviso.textContent = cantidad === 0
    ? 'Retiraste el bolso del carrito.'
    : `${actual.nombre ?? 'Bolso'} · ${actual.color ?? color}. Cantidad en el carrito: ${cantidad}.`;
  guardarCarrito();
  mostrarCarrito();
  return true;
}

export function agregarProducto(modelo, color, aviso) {
  const linea = lineas.find((item) => item.modelo === modelo && item.color === color);
  actualizarCantidad(modelo, color, (linea?.cantidad ?? 0) + 1, aviso);
}

function problemaLinea({ modelo, color }) {
  const actual = datosLinea(modelo, color);
  if (!actual.color) return 'Este modelo o color ya no está disponible. Retira la línea.';
  if (actual.stock === 0) return 'Este modelo está agotado. Retira la línea.';
  if (cantidadDelModelo(modelo) > actual.stock) {
    return `Quedan ${actual.stock} unidades entre todos sus colores. Reduce la cantidad.`;
  }
  return '';
}

function precioLinea(linea) {
  return datosLinea(linea.modelo, linea.color).precio ?? linea.visto.precio;
}

function totalProductos() {
  return lineas.reduce((suma, linea) => suma + BigInt(precioLinea(linea) ?? 0) * BigInt(linea.cantidad), 0n);
}

function mostrarCarrito() {
  lista.replaceChildren();
  for (const linea of lineas) {
    const { modelo, color, cantidad, visto } = linea;
    const actual = datosLinea(modelo, color);
    const importe = precioLinea(linea);
    const descripcion = `${actual.nombre ?? visto.nombre ?? modelo} · ${actual.color ?? visto.color ?? color}`;
    const problema = problemaLinea(linea);
    const fila = document.createElement('li');
    const titulo = document.createElement('h3');
    titulo.textContent = descripcion;
    const precios = document.createElement('p');
    precios.textContent = importe === undefined ? 'Precio no disponible'
      : `Precio unitario ${enCop(importe)} · Subtotal ${enCop(BigInt(importe) * BigInt(cantidad))}`;
    fila.append(titulo, precios);
    if (problema || !actual.disponible) {
      const aviso = document.createElement('p');
      aviso.textContent = problema || avisoStock;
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
      boton.disabled = (texto === '−' && cantidad === 1) || (texto === '+' && Boolean(problema));
      boton.addEventListener('click', () => {
        if (!actualizarCantidad(modelo, color, siguiente, estado)) return;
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
  const habilitado = formatoWhatsapp.test(numeroWhatsApp);
  pedir.disabled = consultando || !habilitado || lineas.length === 0;
  pedir.textContent = revisando ? 'Confirmar y abrir WhatsApp' : 'Pedir por WhatsApp';
  document.querySelector('#whatsapp-sin-numero').hidden = habilitado;
}

function revisarLineas() {
  const cambios = [];
  for (const linea of lineas) {
    const nuevo = datosLinea(linea.modelo, linea.color);
    if (!nuevo.color) continue;
    const anterior = linea.visto;
    if (anterior.precio !== nuevo.precio) {
      cambios.push(`${nuevo.nombre}: precio actualizado a ${enCop(nuevo.precio)}.`);
    }
    if (anterior.stock !== nuevo.stock || anterior.disponible !== nuevo.disponible) {
      cambios.push(`${nuevo.nombre} · ${nuevo.color}: cambió la disponibilidad.`);
    }
    linea.visto = nuevo;
  }
  return cambios;
}

pedir.addEventListener('click', async () => {
  consultando = true;
  pedir.disabled = true;
  estado.textContent = 'Consultando precios y disponibilidad…';
  try {
    const actual = await cargarTienda();
    productos = actual.productos;
    const numeroNuevo = actual.contacto?.whatsapp ?? '';
    const cambios = revisarLineas();
    if (numeroWhatsApp !== numeroNuevo) cambios.push('Cambió el número de WhatsApp de la tienda.');
    numeroWhatsApp = numeroNuevo;
    if (actual.contacto) mostrarContacto(actual.contacto);
    if (lineas.some(problemaLinea)) {
      estado.textContent = ['Revisa la disponibilidad y corrige las líneas señaladas.', ...cambios].join(' ');
      revisando = true;
    } else if (!formatoWhatsapp.test(numeroWhatsApp)) {
      estado.textContent = 'Los pedidos por WhatsApp aún no están habilitados.';
    } else if (cambios.length) {
      estado.textContent = [...cambios, 'Revisa el pedido y confirma para continuar.'].join(' ');
      revisando = true;
    } else {
      const resumen = lineas.map(({ cantidad, visto }) => `- ${visto.nombre} · ${visto.color} × ${cantidad}`);
      const mensaje = ['¡Hola, Gancho! Quiero hacer este pedido:', ...resumen,
        '', `Total de productos: ${enCop(totalProductos())}`].join('\n');
      estado.textContent = '';
      location.assign(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`);
    }
    guardarCarrito();
  } catch {
    estado.textContent = 'No pudimos consultar la tienda. Vuelve a intentar el pedido.';
  } finally {
    consultando = false;
    mostrarCarrito();
    if (!pedir.disabled) pedir.focus();
  }
});

export function iniciarCarrito(datos) {
  productos = datos.productos;
  numeroWhatsApp = datos.contacto.whatsapp;
  lineas = cargarCarrito();
  mostrarCarrito();
  carrito.hidden = false;
  acceso.hidden = false;
}
