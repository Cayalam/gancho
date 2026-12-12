import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js';
import { connectAuthEmulator, getAuth } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import {
  collection, connectFirestoreEmulator, doc, getDocFromServer, getDocsFromServer,
  getFirestore, query, where,
} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
import {
  connectStorageEmulator, getBlob, getStorage, ref,
} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-storage.js';
import { configuracionPublicada } from './firebase-config.js';

const local = ['127.0.0.1', 'localhost'].includes(location.hostname);
const configuracion = local ? {
  apiKey: 'demo-gancho',
  projectId: 'demo-gancho',
  storageBucket: 'demo-gancho.firebasestorage.app',
} : configuracionPublicada;
if (!configuracion) throw new Error('Falta la configuración de Firebase.');

const app = initializeApp(configuracion);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
storage.maxUploadRetryTime = 30_000;
if (local) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8180);
  connectStorageEmulator(storage, '127.0.0.1', 9199);
}

export const contactoRef = doc(db, 'tienda', 'contacto');
export const productosRef = collection(db, 'productos');
export const formatoWhatsapp = /^[1-9][0-9]{6,14}$/;
export const formatoCop = new Intl.NumberFormat('es-CO');
export const enCop = (valor) => `$${formatoCop.format(valor)} COP`;
export const rutaFoto = (modelo, archivo) => ref(storage, `bolsos/${modelo}/${archivo}`);
export const limiteFoto = 5 * 1024 * 1024;
export const tiposFoto = ['image/jpeg', 'image/png', 'image/webp'];

export function mostrarFotoPublica(imagen, modelo, archivo, alt) {
  imagen.alt = alt;
  imagen.src = `/fotos/${encodeURIComponent(modelo)}/${encodeURIComponent(archivo)}`;
}

export async function cargarTienda() {
  const [datos, contacto] = await Promise.all([
    getDocsFromServer(query(productosRef, where('publicado', '==', true))),
    getDocFromServer(contactoRef),
  ]);
  return {
    productos: new Map(datos.docs.map((producto) => [producto.id, producto.data()])),
    contacto: contacto.data(),
  };
}

export async function mostrarFoto(imagen, modelo, archivo, alt = imagen.alt) {
  const solicitud = Symbol();
  imagen.solicitudFoto = solicitud;
  const anterior = imagen.dataset.blob;
  delete imagen.dataset.blob;
  imagen.removeAttribute('src');
  if (anterior) URL.revokeObjectURL(anterior);
  imagen.alt = alt;
  if (!archivo) return;
  try {
    const blob = await getBlob(rutaFoto(modelo, archivo), limiteFoto);
    if (imagen.solicitudFoto === solicitud) {
      imagen.dataset.blob = URL.createObjectURL(blob);
      imagen.src = imagen.dataset.blob;
    }
  } catch {
    // El texto alternativo sigue identificando la foto si falla la descarga.
    if (imagen.solicitudFoto === solicitud) imagen.src = 'data:,';
  }
}
