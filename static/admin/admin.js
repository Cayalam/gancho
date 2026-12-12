import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import {
  doc, getDocFromServer, getDocsFromServer, runTransaction, setDoc,
} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
import { uploadBytes } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-storage.js';
import {
  auth, contactoRef, db, enCop, formatoWhatsapp, limiteFoto, mostrarFoto, productosRef, rutaFoto, tiposFoto,
} from '../js/datos.js';

const vista = (selector) => document.querySelector(selector);
const ingreso = vista('#ingreso');
const panel = vista('#panel-admin');
const estadoSesion = vista('#estado-sesion');
const estado = vista('#estado-admin');
const lista = vista('#lista-productos');
const editor = vista('#editor-producto');
const formulario = vista('#form-producto');
const contacto = vista('#form-contacto');
const colores = vista('#colores-admin');
const estadoEditor = vista('#estado-editor');
const vistaPrincipal = vista('#vista-principal');
const borrador = { id: '', datos: null };
let guardando = false;

ingreso.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  estadoSesion.textContent = 'Ingresando…';
  const { correo, clave } = ingreso.elements;
  ingreso.querySelector('button').disabled = true;
  try {
    await signInWithEmailAndPassword(auth, correo.value, clave.value);
    ingreso.reset();
  } catch {
    estadoSesion.textContent = 'No se pudo iniciar sesión. Revisa tu correo y contraseña.';
  } finally {
    ingreso.querySelector('button').disabled = false;
  }
});

vista('#salir').addEventListener('click', () => signOut(auth));
onAuthStateChanged(auth, async (usuario) => {
  panel.hidden = true;
  ingreso.hidden = Boolean(usuario);
  lista.replaceChildren();
  contacto.reset();
  if (!usuario) {
    if (editor.open) editor.close();
    if (estadoSesion.textContent !== 'Esta cuenta no tiene acceso al panel.') estadoSesion.textContent = '';
    return;
  }
  estadoSesion.textContent = 'Comprobando permisos…';
  try {
    const permiso = await getDocFromServer(doc(db, 'privado', 'admin'));
    if (permiso.data()?.uid !== usuario.uid) throw new Error('permission-denied');
  } catch {
    estadoSesion.textContent = 'Esta cuenta no tiene acceso al panel.';
    await signOut(auth);
    return;
  }
  if (auth.currentUser !== usuario) return;
  estadoSesion.textContent = '';
  panel.hidden = false;
  try {
    const [configuracion] = await Promise.all([getDocFromServer(contactoRef), cargarProductos()]);
    const datosContacto = configuracion.data() ?? {};
    for (const campo of ['correo', 'ubicacion', 'instagram', 'facebook', 'whatsapp']) {
      contacto.elements[campo].value = datosContacto[campo] ?? '';
    }
  } catch {
    estado.textContent = 'No se pudieron cargar los datos. Recarga el panel para reintentar.';
  }
});

function mostrarSeccion(productos) {
  vista('#productos-admin').hidden = !productos;
  vista('#contacto-admin').hidden = productos;
  vista('#ver-productos').setAttribute('aria-pressed', productos);
  vista('#ver-contacto').setAttribute('aria-pressed', !productos);
  estado.textContent = '';
}

vista('#ver-productos').addEventListener('click', () => mostrarSeccion(true));
vista('#ver-contacto').addEventListener('click', () => mostrarSeccion(false));

async function cargarProductos() {
  const productos = await getDocsFromServer(productosRef);
  const filas = productos.docs.map((producto) => {
    const datos = producto.data();
    const fila = document.createElement('li');
    fila.className = 'producto-admin';
    const img = document.createElement('img');
    mostrarFoto(img, producto.id, datos.principal, datos.alt);
    const bloque = document.createElement('div');
    const nombre = document.createElement('h3');
    nombre.textContent = datos.nombre;
    const detalle = document.createElement('p');
    const disponibilidad = datos.stock === 0 ? 'Agotado'
      : `${datos.stock} ${datos.stock === 1 ? 'disponible' : 'disponibles'}`;
    detalle.textContent = `${enCop(datos.precio)} · ${disponibilidad} · ${datos.publicado ? 'Publicado' : 'Oculto'}`;
    bloque.append(nombre, detalle);
    const editar = document.createElement('button');
    editar.type = 'button';
    editar.textContent = 'Editar';
    editar.setAttribute('aria-label', 'Editar ' + datos.nombre);
    editar.addEventListener('click', () => abrirEditor(producto.id, datos));
    fila.append(img, bloque, editar);
    return fila;
  });
  for (const img of lista.querySelectorAll('img')) limpiarFoto(img);
  lista.replaceChildren(...filas);
}

function limpiarFoto(img) {
  mostrarFoto(img);
}

function seleccionarFoto(campo, imagen) {
  const archivo = campo.files[0];
  const valido = !archivo || (tiposFoto.includes(archivo.type) && archivo.size > 0 && archivo.size <= limiteFoto);
  campo.setCustomValidity(valido ? '' : 'Elige una foto JPEG, PNG o WebP de hasta 5 MB.');
  if (archivo && valido) {
    limpiarFoto(imagen);
    imagen.dataset.blob = URL.createObjectURL(archivo);
    imagen.src = imagen.dataset.blob;
  }
  campo.reportValidity();
  return archivo;
}

function agregarColor(id, datos = {}) {
  const fila = vista('#plantilla-color').content.firstElementChild.cloneNode(true);
  fila.dataset.color = id;
  fila.querySelector('[name=color]').value = datos.nombre ?? '';
  fila.querySelector('[name=disponible]').checked = datos.disponible ?? false;
  const campo = fila.querySelector('[name=foto]');
  const imagen = fila.querySelector('img');
  const restaurarFoto = () => mostrarFoto(imagen, borrador.id, datos.foto, 'Vista previa del color');
  restaurarFoto();
  campo.addEventListener('change', () => {
    if (!seleccionarFoto(campo, imagen)) restaurarFoto();
  });
  fila.querySelector('.quitar-color').addEventListener('click', () => {
    limpiarFoto(imagen);
    fila.remove();
    vista('#nuevo-color').focus();
  });
  colores.append(fila);
  return fila;
}

function abrirEditor(id, datos) {
  Object.assign(borrador, { id, datos });
  formulario.reset();
  formulario.elements.principal.setCustomValidity('');
  estadoEditor.textContent = '';
  vista('#titulo-editor').textContent = datos ? 'Editar ' + datos.nombre : 'Nuevo producto';
  for (const campo of ['nombre', 'precio', 'stock', 'alt']) {
    formulario.elements[campo].value = datos?.[campo] ?? '';
  }
  formulario.elements.publicado.value = String(datos?.publicado ?? false);
  mostrarFoto(vistaPrincipal, id, datos?.principal, 'Vista previa de la foto principal');
  for (const [color, variante] of Object.entries(datos?.variantes ?? {})) agregarColor(color, variante);
  editor.showModal();
}

vista('#nuevo').addEventListener('click', () => abrirEditor(doc(productosRef).id, null));
vista('#nuevo-color').addEventListener('click', () => agregarColor(crypto.randomUUID()).querySelector('input').focus());
vista('#cancelar').addEventListener('click', () => editor.close());
editor.addEventListener('cancel', (evento) => {
  if (guardando) evento.preventDefault();
});
editor.addEventListener('close', () => {
  limpiarFoto(vistaPrincipal);
  for (const img of colores.querySelectorAll('img')) limpiarFoto(img);
  colores.replaceChildren();
});
formulario.elements.principal.addEventListener('change', ({ target }) => {
  if (!seleccionarFoto(target, vistaPrincipal)) {
    mostrarFoto(vistaPrincipal, borrador.id, borrador.datos?.principal, 'Vista previa de la foto principal');
  }
});

async function subirFoto(modelo, archivo, anterior) {
  if (!archivo) return anterior;
  const nombre = crypto.randomUUID();
  await uploadBytes(rutaFoto(modelo, nombre), archivo, {
    contentType: archivo.type, cacheControl: 'private, no-store',
  });
  return nombre;
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (guardando) return;
  const { id, datos } = borrador;
  const campos = formulario.elements;
  const nombre = campos.nombre.value.trim();
  const alt = campos.alt.value.trim();
  const publicado = campos.publicado.value === 'true';
  const principal = campos.principal.files[0];
  const variantes = Array.from(colores.children, (fila) => ({
    id: fila.dataset.color,
    nombre: fila.querySelector('[name=color]').value.trim(),
    disponible: fila.querySelector('[name=disponible]').checked,
    archivo: fila.querySelector('[name=foto]').files[0],
  }));
  if (!nombre || !alt || variantes.some((variante) => !variante.nombre)) {
    estadoEditor.textContent = 'Escribe el nombre, la descripción de la foto y el nombre de cada color.';
    return;
  }
  if (publicado && (!principal && !datos?.principal || !variantes.length ||
      variantes.some((variante) => !variante.archivo && !datos?.variantes[variante.id]?.foto))) {
    estadoEditor.textContent = 'Para publicar, añade la foto principal y al menos un color con su foto. Cada color debe tener foto.';
    return;
  }
  const precio = campos.precio.valueAsNumber;
  const stock = campos.stock.valueAsNumber;
  if (!Number.isSafeInteger(precio) || precio < 1 || !Number.isSafeInteger(stock) || stock < 0) {
    estadoEditor.textContent = 'El precio debe ser un entero positivo y el total un entero no negativo.';
    return;
  }
  guardando = true;
  const controles = Array.from(formulario.querySelectorAll('input, select, button'));
  controles.forEach((control) => { control.disabled = true; });
  estadoEditor.textContent = 'Guardando producto…';
  try {
    const fotoPrincipal = await subirFoto(id, principal, datos?.principal ?? '');
    const coloresGuardados = await Promise.all(variantes.map(async (variante) => [
      variante.id,
      { nombre: variante.nombre, disponible: variante.disponible,
        foto: await subirFoto(id, variante.archivo, datos?.variantes[variante.id]?.foto ?? '') },
    ]));
    await runTransaction(db, async (transaccion) => {
      const ref = doc(productosRef, id);
      const actual = await transaccion.get(ref);
      if ((actual.data()?.revision ?? 0) !== (datos?.revision ?? 0) || actual.exists() !== Boolean(datos)) {
        throw new Error('producto-actualizado');
      }
      transaccion.set(ref, {
        nombre, alt, precio, stock, publicado, principal: fotoPrincipal,
        variantes: Object.fromEntries(coloresGuardados), revision: (datos?.revision ?? 0) + 1,
      });
    });
    editor.close();
    estado.textContent = 'Producto guardado.';
    try {
      await cargarProductos();
    } catch {
      estado.textContent = 'Producto guardado. Recarga el panel para actualizar la lista.';
    }
  } catch (error) {
    estadoEditor.textContent = error.message === 'producto-actualizado'
      ? 'El producto cambió en otra sesión. Recarga el panel antes de editarlo.'
      : 'No se pudo guardar el producto. Revisa la conexión e inténtalo de nuevo.';
  } finally {
    guardando = false;
    controles.forEach((control) => { control.disabled = false; });
  }
});

function redValida(valor, dominio) {
  try {
    const url = new URL(valor);
    return url.protocol === 'https:' && url.origin === `https://${url.hostname}` &&
      !url.username && !url.password && [dominio, 'www.' + dominio].includes(url.hostname) &&
      url.pathname !== '/';
  } catch { return false; }
}

contacto.addEventListener('input', ({ target }) => target.setCustomValidity(''));
contacto.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(Array.from(new FormData(contacto), ([clave, valor]) => [clave, valor.trim()]));
  const errores = {
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo) ? '' : 'Escribe un correo válido.',
    ubicacion: datos.ubicacion ? '' : 'Escribe la ubicación.',
    instagram: redValida(datos.instagram, 'instagram.com') ? '' : 'Escribe la URL HTTPS del perfil de Instagram.',
    facebook: redValida(datos.facebook, 'facebook.com') ? '' : 'Escribe la URL HTTPS del perfil de Facebook.',
    whatsapp: !datos.whatsapp || formatoWhatsapp.test(datos.whatsapp) ? '' : 'Escribe entre 7 y 15 dígitos con código de país.',
  };
  for (const [campo, error] of Object.entries(errores)) contacto.elements[campo].setCustomValidity(error);
  if (!contacto.reportValidity()) return;
  const boton = contacto.querySelector('button');
  boton.disabled = true;
  try {
    await setDoc(contactoRef, datos);
    estado.textContent = 'Contacto guardado.';
  } catch {
    estado.textContent = 'No se pudo guardar el contacto. Revisa la conexión e inténtalo de nuevo.';
  } finally {
    boton.disabled = false;
  }
});
