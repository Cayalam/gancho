import { enCop, formatoWhatsapp, mostrarFotoPublica } from './datos.js';

function elemento(tipo, texto, clase) {
  const nodo = document.createElement(tipo);
  if (texto) nodo.textContent = texto;
  if (clase) nodo.className = clase;
  return nodo;
}

export function mostrarContacto(contacto) {
  const enlaces = [
    ['Instagram', contacto.instagram, '@' + new URL(contacto.instagram).pathname.split('/')[1]],
    ['Correo', 'mailto:' + contacto.correo, contacto.correo],
    ['', contacto.facebook, 'Gancho en Facebook'],
  ];
  if (formatoWhatsapp.test(contacto.whatsapp)) {
    enlaces.push(['WhatsApp', 'https://wa.me/' + contacto.whatsapp, '+' + contacto.whatsapp]);
  }
  const seccion = document.querySelector('#datos-contacto');
  seccion.replaceChildren();
  for (const [etiqueta, destino, texto] of enlaces) {
    const parrafo = elemento('p', etiqueta && etiqueta + ' ');
    const enlace = elemento('a', texto);
    enlace.href = destino;
    parrafo.append(enlace);
    seccion.append(parrafo);
  }
  seccion.append(elemento('p', contacto.ubicacion));
}

export function mostrarTienda(productos) {
  const catalogo = document.querySelector('.catalogo');
  const seleccion = document.querySelector('#modelo');
  for (const [id, producto] of productos) {
    const tarjeta = elemento('li', '', 'tarjeta');
    tarjeta.dataset.modelo = id;
    const imagen = elemento('img');
    mostrarFotoPublica(imagen, id, producto.principal, producto.alt);
    const detalle = elemento('div', '', 'detalle');
    detalle.append(elemento('h2', producto.nombre), elemento('p', enCop(producto.precio)),
      elemento('p', `Disponibles: ${producto.stock} bolsos`));
    tarjeta.append(imagen, detalle);
    catalogo.append(tarjeta);
    seleccion.add(new Option(producto.nombre, id));
  }
  return catalogo.querySelectorAll('.tarjeta');
}

export function crearDestacados(productos, destacados) {
  const panel = destacados.querySelector('.destacados-panel');
  const indicadores = destacados.querySelector('.destacado-indicadores');
  for (const id of ['anturio', 'cayena', 'heliconia']) {
    const producto = productos.get(id);
    if (!producto) continue;
    const diapositiva = elemento('article', '', 'destacado');
    diapositiva.dataset.modelo = id;
    diapositiva.hidden = panel.childElementCount > 0;
    const texto = elemento('div', '', 'destacado-texto');
    const boton = elemento('button', 'Ver bolso', 'destacado-ficha');
    boton.type = 'button';
    boton.setAttribute('aria-label', `Ver bolso ${producto.nombre}`);
    boton.setAttribute('aria-haspopup', 'dialog');
    texto.append(elemento('h2', producto.nombre), boton);
    const imagen = elemento('img');
    mostrarFotoPublica(imagen, id, producto.principal, producto.alt);
    diapositiva.append(texto, imagen);
    panel.append(diapositiva);
    const indicador = elemento('button');
    indicador.type = 'button';
    indicador.setAttribute('aria-label', `Mostrar ${producto.nombre}`);
    if (!diapositiva.hidden) indicador.setAttribute('aria-current', 'true');
    indicadores.append(indicador);
  }
  for (const control of destacados.querySelectorAll('.destacado-flecha, .destacado-indicadores, .destacado-rotacion')) {
    control.hidden = panel.childElementCount < 2;
  }
  return panel.querySelectorAll('.destacado');
}
