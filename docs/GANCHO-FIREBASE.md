# Gancho en local y en Firebase

## Abrir la tienda y el panel en local

Usa Node.js 22, npm y Java 21 o superior. Ejecuta los comandos desde la raíz. En PowerShell, puedes usar `npm.cmd` y `npx.cmd`.

```sh
npm ci
npm run local
```

Cuando los emuladores estén listos, ejecuta el comando de carga en otra terminal.

```sh
npm run cargar
```

- [Tienda](http://127.0.0.1:8010/)
- [Panel](http://127.0.0.1:8010/admin/)
- Cuenta ficticia del panel `dueno@example.test` con contraseña `Gancho-pruebas-2026`.

El proyecto `demo-gancho` funciona con los emuladores. El primer arranque descarga los emuladores y el navegador descarga el SDK web de Firebase. El contacto de la carga local usa un número ficticio. Los datos se reinician al detener los emuladores. Volver a ejecutar la carga durante una sesión conserva los productos y el contacto editados.

## Pruebas automatizadas

Cierra los emuladores manuales antes de iniciar la suite. Con Chrome instalado, ejecuta el siguiente comando.

```sh
npm run verificar
```

La suite inicia un proyecto local limpio, carga los datos, prueba el catálogo y el panel, hace solicitudes directas a Firestore y Storage e intercepta la navegación a WhatsApp.

## Configuración previa a publicar

1. Crea o selecciona el proyecto de Firebase y habilita Blaze con una cuenta de facturación vinculada. Cloud Storage y el despliegue de la función HTTPS requieren Blaze. El proyecto de emuladores puede ejecutarse sin facturación. [Cloud Storage](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024) · [Cloud Functions con Hosting](https://firebase.google.com/docs/hosting/functions)
2. Registra una aplicación web y copia su configuración a `static/js/firebase-config.js`. Habilita correo y contraseña en Firebase Authentication, configura el dominio de Hosting y crea allí la cuenta del dueño.
3. Crea la base predeterminada de Firestore y el bucket predeterminado privado de Storage. En Firestore crea `privado/admin` con el campo de texto `uid` igual al UID de la cuenta del dueño. Al publicar las reglas de Storage, habilita su acceso de lectura a Firestore para comprobar ese UID. La identidad de ejecución de `fotoPublica` necesita lectura en Firestore y lectura de objetos del bucket. Configura CORS del bucket para los orígenes HTTPS del panel, con GET para las vistas previas que usa el SDK web. [Descargas web de Storage](https://firebase.google.com/docs/storage/web/download-files)
4. Con credenciales de aplicación de Google Cloud autorizadas en ese proyecto, ejecuta `npm run cargar -- --publicacion ID_PROYECTO NOMBRE_BUCKET`. La carga crea los cinco modelos, las fotos y el contacto de referencia si faltan. Puedes verificar o editar sus datos en el panel una vez disponible.
5. Tras la aprobación de publicación, instala las reglas y publica la función y el sitio con `npx firebase deploy --project ID_PROYECTO --only firestore:rules,storage,functions,hosting`. Comprueba el acceso del dueño, un cambio visible en el catálogo y la denegación de acceso a una foto después de ocultar su modelo.

Las fotos se suben con un nombre nuevo cada vez y Firestore publica la nueva referencia en una transacción. Las fotos sustituidas y las de intentos de guardado fallidos quedan privadas en el bucket y pueden acumularse. El límite es de 5 MB por foto en formato JPEG, PNG o WebP.
