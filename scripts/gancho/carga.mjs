import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { fileURLToPath } from 'node:url';

const [modo, proyecto, bucket] = process.argv.slice(2);
const local = modo === undefined;
if (!local && (modo !== '--publicacion' || !proyecto || !bucket)) {
  throw new Error('Indica --publicacion, el ID del proyecto y el bucket.');
}
if (local) {
  process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8180';
  process.env.FIREBASE_STORAGE_EMULATOR_HOST = '127.0.0.1:9199';
}
if (!local && ['FIREBASE_AUTH_EMULATOR_HOST', 'FIRESTORE_EMULATOR_HOST', 'FIREBASE_STORAGE_EMULATOR_HOST']
  .some((variable) => process.env[variable])) {
  throw new Error('La carga publicada requiere una sesión sin variables de emuladores.');
}

const app = initializeApp(local ? {
  projectId: 'demo-gancho',
  storageBucket: 'demo-gancho.firebasestorage.app',
} : { projectId: proyecto, storageBucket: bucket, credential: applicationDefault() });
const db = getFirestore(app);
const fotos = getStorage(app).bucket();
const adminRef = db.doc('privado/admin');
if (local) {
  const uid = 'dueno-local';
  try {
    await getAuth(app).getUser(uid);
  } catch (error) {
    if (error.code !== 'auth/user-not-found') throw error;
    await getAuth(app).createUser({ uid, email: 'dueno@example.test', password: 'Gancho-pruebas-2026' });
  }
  await adminRef.set({ uid });
} else if (!(await adminRef.get()).exists) {
  throw new Error('Crea primero privado/admin con el UID del dueño.');
}

const modelos = [
  ['anturio', 'Anturio', 60000, 6, 'Bolso rosa con asa corta y dos hebillas', 'beige lila marron negro rosa'],
  ['cayena', 'Cayena', 58000, 8, 'Bolso oscuro con solapa, llevado al hombro', 'blanco negro'],
  ['clavel', 'Clavel', 58000, 3, 'Bolso beige y crema con asa de mano', 'beige blanco marron negro'],
  ['heliconia', 'Heliconia', 58000, 7, 'Bolso rojo curvo con asa de hombro', 'blanco lila marron rojo'],
  ['orquidea', 'Orquídea', 58000, 5, 'Bolso blanco con asa fruncida', 'beige blanco negro rojo rosa'],
];

async function crearSiFalta(ref, datos) {
  try {
    await ref.create(datos);
  } catch (error) {
    if (error.code !== 6) throw error;
  }
}

for (const [id, nombre, precio, stock, alt, colores] of modelos) {
  const ref = db.doc(`productos/${id}`);
  if ((await ref.get()).exists) continue;
  const principal = `${id}.png`;
  const variantes = Object.fromEntries(colores.split(' ').map((color) => [
    color, { nombre: color === 'marron' ? 'Marrón' : color[0].toUpperCase() + color.slice(1),
      foto: `${id}-${color}.png`, disponible: false },
  ]));
  const archivos = [principal, ...Object.values(variantes).map(({ foto }) => foto)];
  for (const archivo of archivos) {
    const destination = `bolsos/${id}/${archivo}`;
    if ((await fotos.file(destination).exists())[0]) continue;
    try {
      await fotos.upload(fileURLToPath(new URL(`./bolsos/${archivo}`, import.meta.url)), {
        destination, resumable: false, metadata: { contentType: 'image/png', cacheControl: 'private, no-store' },
        preconditionOpts: { ifGenerationMatch: 0 },
      });
    } catch (error) {
      if (error.code !== 412) throw error;
    }
  }
  await crearSiFalta(ref, { nombre, precio, stock, alt, principal, variantes, publicado: true });
}

await crearSiFalta(db.doc('tienda/contacto'), {
  correo: 'ganchobga@gmail.com',
  ubicacion: 'Bucaramanga, Santander, Colombia',
  instagram: 'https://www.instagram.com/gancho_bga/',
  facebook: 'https://www.facebook.com/profile.php?id=61574765424332&locale=es_LA',
  whatsapp: local ? '12025550123' : '573023063853',
});
console.log('Carga inicial de Gancho lista.');
