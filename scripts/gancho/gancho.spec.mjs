import { expect, test } from '@playwright/test';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const identidad = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:';
const documentos = 'http://127.0.0.1:8180/v1/projects/demo-gancho/databases/(default)/documents';
const objetos = 'http://127.0.0.1:9199/v0/b/demo-gancho.firebasestorage.app/o';
const dueno = { email: 'dueno@example.test', password: 'Gancho-pruebas-2026' };
const foto = new URL('./bolsos/luna.jpg', import.meta.url);

async function autenticar(request, accion, cuenta) {
  const respuesta = await request.post(identidad + accion + '?key=demo-gancho', {
    data: { ...cuenta, returnSecureToken: true },
  });
  expect(respuesta.ok()).toBeTruthy();
  return (await respuesta.json()).idToken;
}

const credencial = (token) => token ? { Authorization: 'Bearer ' + token } : {};
const archivo = (ruta) => objetos + '/' + encodeURIComponent(ruta);
const publicado = (valor) => ({ fields: { publicado: { booleanValue: valor } } });

async function entrar(page, cuenta = dueno) {
  await page.goto('/admin/');
  await page.locator('#ingreso').getByLabel('Correo').fill(cuenta.email);
  await page.getByLabel('Contraseña').fill(cuenta.password);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

async function verificarFoto(imagen) {
  await expect.poll(() => imagen.evaluate((img) => img.naturalWidth), { timeout: 20_000 }).toBeGreaterThan(0);
}

test('catálogo, filtro, fotos y carrusel en móvil y escritorio', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 890 });
    await page.goto('/');
    await expect(page.locator('.tarjeta')).toHaveCount(5);
    await expect(page.getByRole('button', { name: 'Pedir por WhatsApp' })).toBeDisabled();
    await expect(page.getByRole('link', { name: 'ganchobga@gmail.com' })).toHaveAttribute('href', 'mailto:ganchobga@gmail.com');
    await page.getByRole('navigation').getByRole('link', { name: 'Contacto' }).press('Enter');
    expect(new URL(page.url()).hash).toBe('#contacto');
    for (const [id, precio, cantidad] of [
      ['anturio', '$60.000 COP', 6], ['cayena', '$58.000 COP', 8], ['clavel', '$58.000 COP', 3],
      ['heliconia', '$58.000 COP', 7], ['orquidea', '$58.000 COP', 5],
    ]) {
      const tarjeta = page.locator(`.tarjeta[data-modelo="${id}"]`);
      await expect(tarjeta).toContainText(precio);
      await expect(tarjeta).toContainText(`Disponibles: ${cantidad}`);
      await expect(tarjeta.locator('img')).toHaveAttribute('alt', /^Bolso/);
      await verificarFoto(tarjeta.locator('img'));
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.getByRole('button', { name: 'Reanudar' })).toBeVisible();
    await page.getByLabel('Filtrar por modelo').selectOption('clavel');
    await expect(page.locator('.tarjeta:visible')).toHaveCount(1);
    await page.getByRole('button', { name: 'Bolso siguiente' }).click();
    await expect(page.getByRole('button', { name: 'Ver bolso Cayena' })).toBeVisible();
    await page.getByRole('button', { name: 'Mostrar Heliconia' }).click();
    await page.getByRole('button', { name: 'Ver bolso Heliconia' }).click();
    await page.getByRole('button', { name: /^Blanco/ }).press('Enter');
    await expect(page.locator('#ficha-color')).toHaveText('Color: Blanco');
    await expect(page.locator('#ficha-disponibilidad')).toContainText('por confirmar');
    await verificarFoto(page.locator('#ficha-foto'));
    await page.getByRole('button', { name: 'Cerrar ficha' }).click();
    await expect(page.locator('.tarjeta:visible')).toContainText('Clavel');
    await page.getByLabel('Filtrar por modelo').selectOption('');
    await expect(page.locator('.tarjeta:visible')).toHaveCount(5);
    await page.getByRole('button', { name: 'Clavel', exact: true }).click();
    for (const color of ['Beige', 'Blanco', 'Blanco']) {
      await page.getByRole('button', { name: new RegExp('^' + color) }).click();
      await page.getByRole('button', { name: 'Agregar al carrito' }).click();
    }
    await page.getByRole('button', { name: 'Agregar al carrito' }).click();
    await expect(page.locator('#ficha-carrito-estado')).toContainText('3 unidades');
    await page.getByRole('button', { name: 'Cerrar ficha' }).click();
    await expect(page.locator('#carrito-productos > li')).toHaveCount(2);
    await expect(page.locator('#carrito-total')).toHaveText('$174.000 COP');
    await page.getByRole('button', { name: 'Retirar Clavel · Beige' }).click();
    await expect(page.locator('#carrito-total')).toHaveText('$116.000 COP');
    await page.getByRole('button', { name: 'Retirar Clavel · Blanco' }).click();
  }
});

test('reglas de lectura y escritura con solicitudes directas', async ({ request }) => {
  const ajeno = await autenticar(request, 'signUp', { email: 'visitante@example.test', password: dueno.password });
  const admin = await autenticar(request, 'signInWithPassword', dueno);
  const endpoint = documentos + '/productos/anturio';
  const contacto = documentos + '/tienda/contacto';
  const png = await readFile(new URL('./bolsos/anturio.png', import.meta.url));
  const destino = objetos + '?name=' + encodeURIComponent('bolsos/anturio/privada.png');
  const lectura = archivo('bolsos/anturio/anturio.png') + '?alt=media';
  expect((await request.get('/fotos/anturio/anturio.png')).ok()).toBeTruthy();
  expect((await request.get(lectura)).status()).toBe(403);
  expect((await request.get(archivo('bolsos/anturio/anturio.png'))).status()).toBe(403);
  expect((await request.get(contacto)).ok()).toBeTruthy();
  for (const token of [null, ajeno]) {
    const headers = credencial(token);
    expect((await request.patch(endpoint + '?updateMask.fieldPaths=publicado', { headers, data: publicado(false) })).status()).toBe(403);
    expect((await request.patch(documentos + '/productos/nuevo', { headers, data: publicado(true) })).status()).toBe(403);
    expect((await request.patch(contacto, { headers, data: { fields: { whatsapp: { stringValue: '12025550199' } } } })).status()).toBe(403);
    for (const ruta of ['privada.png', 'anturio.png']) {
      const url = objetos + '?name=' + encodeURIComponent('bolsos/anturio/' + ruta);
      expect([401, 403]).toContain((await request.post(url, { headers: { ...headers, 'Content-Type': 'image/png' }, data: png })).status());
    }
  }
  const headers = credencial(admin);
  expect((await request.post(destino, { headers: { ...headers, 'Content-Type': 'image/png' }, data: png })).ok()).toBeTruthy();
  expect([401, 403]).toContain((await request.get(archivo('bolsos/anturio/privada.png') + '?alt=media')).status());
  expect((await request.get('/fotos/anturio/privada.png')).status()).toBe(404);
  const cambiar = (valor) => request.patch(endpoint + '?updateMask.fieldPaths=publicado', { headers, data: publicado(valor) });
  expect((await cambiar(false)).ok()).toBeTruthy();
  try {
    for (const token of [null, ajeno]) {
      expect((await request.get(endpoint, { headers: credencial(token) })).status()).toBe(403);
      expect([401, 403]).toContain((await request.get(lectura, { headers: credencial(token) })).status());
    }
    expect((await request.get(lectura, { headers })).ok()).toBeTruthy();
    expect((await request.get('/fotos/anturio/anturio.png')).status()).toBe(404);
  } finally {
    expect((await cambiar(true)).ok()).toBeTruthy();
  }
});

test('las veinte fotos por color coinciden con los archivos de migración', async ({ request }) => {
  const carpeta = new URL('./bolsos/', import.meta.url);
  const variantes = (await readdir(carpeta)).filter((nombre) => nombre.includes('-') && nombre.endsWith('.png'));
  expect(variantes).toHaveLength(20);
  for (const nombre of variantes) {
    const modelo = nombre.split('-')[0];
    const respuesta = await request.get(`/fotos/${modelo}/${nombre}`);
    expect(respuesta.ok()).toBeTruthy();
    expect((await respuesta.body()).equals(await readFile(new URL(nombre, carpeta)))).toBe(true);
  }
});

test('panel, cambios publicados y confirmación de WhatsApp', async ({ page, browser, request }) => {
  const otraCuenta = { ...dueno, email: 'otra-cuenta@example.test' };
  await autenticar(request, 'signUp', otraCuenta);
  await entrar(page, otraCuenta);
  await expect(page.locator('#estado-sesion')).toContainText('no tiene acceso');
  await expect(page.locator('#panel-admin')).toBeHidden();
  await entrar(page, { ...dueno, password: 'incorrecta' });
  await expect(page.locator('#estado-sesion')).toContainText('Revisa tu correo');
  await entrar(page);
  await expect(page.locator('.producto-admin')).toHaveCount(5);
  const publico = await browser.newPage({ baseURL: 'http://127.0.0.1:8010', ignoreHTTPSErrors: true });
  await publico.addInitScript(() => {
    if (!localStorage.getItem('gancho.carrito')) {
      localStorage.setItem('gancho.carrito', JSON.stringify([{ modelo: 'clavel', color: 'beige', cantidad: 2 }]));
    }
  });
  await publico.goto('/');
  await expect(publico.locator('#carrito-total')).toHaveText('$116.000 COP');
  await page.getByRole('button', { name: 'Editar Clavel' }).click();
  await page.getByLabel('Precio en COP').fill('62000');
  await page.getByLabel('Foto principal', { exact: true }).setInputFiles(await archivoPrueba());
  await verificarFoto(page.locator('#vista-principal'));
  await page.locator('.color-admin').first().getByLabel('Foto del color').setInputFiles(await archivoPrueba());
  const patronStorage = 'http://127.0.0.1:9199/**';
  await page.route(patronStorage, (route) => route.request().method() === 'POST'
    ? route.fulfill({
      status: 403,
      headers: { 'Access-Control-Allow-Origin': 'http://127.0.0.1:8010' },
      json: { error: { code: 403, message: 'Prueba de carga denegada' } },
    })
    : route.continue());
  await page.getByRole('button', { name: 'Guardar producto' }).click();
  await expect(page.locator('#estado-editor')).toContainText('No se pudo guardar');
  await publico.reload();
  await expect(publico.locator('.tarjeta[data-modelo=clavel]')).toContainText('$58.000 COP');
  await page.unroute(patronStorage);
  await page.getByRole('button', { name: 'Guardar producto' }).click();
  await expect(page.locator('#estado-admin')).toContainText('Producto guardado');
  await expect(page.locator('.producto-admin').filter({ hasText: 'Clavel' })).toContainText('3 disponibles');
  await page.getByRole('button', { name: 'Contacto', exact: true }).click();
  await page.getByLabel('Instagram').fill('https://example.test/gancho');
  await page.getByRole('button', { name: 'Guardar contacto' }).click();
  expect(await page.getByLabel('Instagram').evaluate((campo) => campo.validity.valid)).toBe(false);
  await page.getByLabel('Instagram').fill('https://www.instagram.com/gancho_prueba/');
  await page.getByLabel('WhatsApp').fill('12025550199');
  await page.getByRole('button', { name: 'Guardar contacto' }).click();
  await expect(page.locator('#estado-admin')).toContainText('Contacto guardado');
  let destino;
  await publico.route('https://wa.me/**', (route) => {
    destino = new URL(route.request().url());
    return route.fulfill({ body: 'Destino capturado' });
  });
  await publico.getByRole('button', { name: 'Pedir por WhatsApp' }).click();
  await expect(publico.locator('#carrito-estado')).toContainText('precio actualizado');
  await expect(publico.locator('#carrito-total')).toHaveText('$124.000 COP');
  expect(destino).toBeUndefined();
  await publico.getByRole('button', { name: 'Confirmar y abrir WhatsApp' }).click();
  await expect.poll(() => destino?.pathname).toBe('/12025550199');
  expect(destino.searchParams.get('text')).toContain('$124.000 COP');
  await publico.goto('/');
  await expect(publico.getByRole('link', { name: '+12025550199' })).toHaveAttribute('href', 'https://wa.me/12025550199');
  const principal = publico.locator('.tarjeta[data-modelo=clavel] img');
  await verificarFoto(principal);
  const imagenNueva = await archivoPrueba();
  expect(await principal.evaluate(async (img) => (await (await fetch(img.src)).blob()).size)).toBe(imagenNueva.buffer.length);
  await publico.getByRole('button', { name: 'Clavel', exact: true }).click();
  await publico.getByRole('button', { name: /^Beige/ }).click();
  await verificarFoto(publico.locator('#ficha-foto'));
  expect(await publico.locator('#ficha-foto').evaluate(async (img) => (await (await fetch(img.src)).blob()).size)).toBe(imagenNueva.buffer.length);
  await publico.getByRole('button', { name: 'Cerrar ficha' }).click();
  await page.getByRole('button', { name: 'Productos' }).click();
  await page.getByRole('button', { name: 'Editar Clavel' }).click();
  await page.getByLabel('Total disponible por modelo').fill('1');
  await page.getByRole('button', { name: 'Guardar producto' }).click();
  await expect(page.locator('.producto-admin').filter({ hasText: 'Clavel' })).toContainText('1 disponible');
  await publico.getByRole('button', { name: 'Pedir por WhatsApp' }).click();
  await expect(publico.locator('#carrito-productos')).toContainText('Reduce la cantidad');
  await publico.getByRole('button', { name: /^Reducir cantidad/ }).click();
  await expect(publico.locator('#carrito-total')).toHaveText('$62.000 COP');
  await publico.evaluate(async () => {
    const { db } = await import('/js/datos.js');
    const { disableNetwork } = await import('https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js');
    await disableNetwork(db);
  });
  await publico.getByRole('button', { name: 'Confirmar y abrir WhatsApp' }).click();
  await expect(publico.locator('#carrito-estado')).toContainText('No pudimos consultar');
  await publico.evaluate(async () => {
    const { db } = await import('/js/datos.js');
    const { enableNetwork } = await import('https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js');
    await enableNetwork(db);
  });
  await page.getByRole('button', { name: 'Editar Clavel' }).click();
  await page.getByRole('combobox', { name: 'Estado' }).selectOption('false');
  await page.getByRole('button', { name: 'Guardar producto' }).click();
  await expect(page.locator('.producto-admin').filter({ hasText: 'Clavel' })).toContainText('Oculto');
  await publico.getByRole('button', { name: 'Confirmar y abrir WhatsApp' }).click();
  await expect(publico.locator('#carrito-productos')).toContainText('ya no está disponible');
  await publico.reload();
  await expect(publico.locator('.tarjeta')).toHaveCount(4);
  await expect(publico.locator('#modelo option[value=clavel]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Nuevo producto' }).click();
  await page.getByLabel('Nombre', { exact: true }).fill('Bolso de prueba');
  await page.getByLabel('Precio en COP').fill('80000');
  await page.getByLabel('Total disponible por modelo').fill('2');
  await page.getByLabel('Descripción de la foto principal').fill('Bolso negro');
  await page.getByRole('combobox', { name: 'Estado' }).selectOption('true');
  await page.getByLabel('Foto principal', { exact: true }).setInputFiles(await archivoPrueba());
  await page.getByRole('button', { name: 'Agregar color' }).click();
  await page.getByLabel('Nombre del color').fill('Grafito');
  await page.getByLabel('Foto del color').setInputFiles(await archivoPrueba());
  await page.getByRole('button', { name: 'Guardar producto' }).click();
  await expect(page.locator('.producto-admin').filter({ hasText: 'Bolso de prueba' })).toContainText('Publicado');
  await publico.reload();
  await expect(publico.getByRole('button', { name: 'Bolso de prueba' })).toBeVisible();
  execFileSync(process.execPath, [fileURLToPath(new URL('./carga.mjs', import.meta.url))]);
  await publico.reload();
  await expect(publico.locator('#modelo option[value=clavel]')).toHaveCount(0);
  await expect(publico.getByRole('link', { name: '+12025550199' })).toBeVisible();
  await page.getByRole('button', { name: 'Contacto', exact: true }).click();
  await page.getByLabel('WhatsApp').fill('');
  await page.getByRole('button', { name: 'Guardar contacto' }).click();
  await expect(page.locator('#estado-admin')).toContainText('Contacto guardado');
  await publico.reload();
  await expect(publico.getByRole('link', { name: '+12025550199' })).toHaveCount(0);
  await expect(publico.getByRole('button', { name: 'Pedir por WhatsApp' })).toBeDisabled();
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page.getByRole('button', { name: 'Entrar' })).toBeVisible();
  await publico.close();
});

async function archivoPrueba() {
  return { name: 'bolso.jpg', mimeType: 'image/jpeg', buffer: await readFile(foto) };
}

test('rotación y controles cuando se ocultan destacados', async ({ page, request }) => {
  await page.clock.install();
  await page.goto('/');
  const activo = page.locator('.destacado:visible');
  await expect(activo).toHaveAttribute('data-modelo', 'anturio');
  await page.clock.runFor(5000);
  await expect(activo).toHaveAttribute('data-modelo', 'cayena');
  await page.getByRole('button', { name: 'Pausar' }).click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(5500);
  await expect(activo).toHaveAttribute('data-modelo', 'cayena');
  await page.getByRole('button', { name: 'Reanudar' }).click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(5000);
  await expect(activo).toHaveAttribute('data-modelo', 'heliconia');
  const admin = await autenticar(request, 'signInWithPassword', dueno);
  const cambiar = async (modelo, visibilidad) => {
    const url = documentos + '/productos/' + modelo + '?updateMask.fieldPaths=publicado';
    expect((await request.patch(url, { headers: credencial(admin), data: publicado(visibilidad) })).ok()).toBeTruthy();
  };
  try {
    await cambiar('anturio', false);
    await cambiar('cayena', false);
    await page.reload();
    await expect(activo).toHaveAttribute('data-modelo', 'heliconia');
    await expect(page.getByRole('button', { name: 'Bolso siguiente' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Pausar' })).toBeHidden();
    await cambiar('heliconia', false);
    await page.reload();
    await expect(page.locator('.tarjeta')).not.toHaveCount(0);
    await expect(page.locator('.destacados')).toBeHidden();
  } finally {
    for (const modelo of ['anturio', 'cayena', 'heliconia']) await cambiar(modelo, true);
  }
});
