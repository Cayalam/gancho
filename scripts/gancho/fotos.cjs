const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getStorage } = require('firebase-admin/storage');
const { onRequest } = require('firebase-functions/v2/https');

initializeApp();
const tipos = new Set(['image/jpeg', 'image/png', 'image/webp']);

exports.fotoPublica = onRequest({ region: 'us-central1', invoker: 'public' }, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.set('Allow', 'GET, HEAD').sendStatus(405);
    return;
  }
  const ruta = /^\/fotos\/([a-zA-Z0-9-]{1,64})\/([a-zA-Z0-9.-]{1,100})$/.exec(req.path);
  if (!ruta || ruta[2] === '.' || ruta[2] === '..') {
    res.sendStatus(404);
    return;
  }
  const [, modelo, archivo] = ruta;
  try {
    const producto = (await getFirestore().doc(`productos/${modelo}`).get()).data();
    const fotos = producto && [producto.principal, ...Object.values(producto.variantes).map((color) => color.foto)];
    if (!producto?.publicado || !fotos.includes(archivo)) {
      res.sendStatus(404);
      return;
    }
    const storage = getStorage();
    const bucket = process.env.FIREBASE_STORAGE_EMULATOR_HOST
      ? storage.bucket('demo-gancho.firebasestorage.app') : storage.bucket();
    const objeto = bucket.file(`bolsos/${modelo}/${archivo}`);
    const [metadata] = await objeto.getMetadata();
    if (!tipos.has(metadata.contentType) || Number(metadata.size) > 5 * 1024 * 1024) {
      res.sendStatus(404);
      return;
    }
    res.set('Content-Type', metadata.contentType);
    if (req.method === 'HEAD') {
      res.set('Content-Length', String(metadata.size)).end();
      return;
    }
    const [bytes] = await objeto.download();
    res.send(bytes);
  } catch (error) {
    if (error.code === 404) res.sendStatus(404);
    else {
      console.error('No se pudo servir la foto de Gancho.', error);
      res.sendStatus(503);
    }
  }
});
