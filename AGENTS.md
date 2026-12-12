# AGENTS.md · Tienda de bolsos

## Proyecto

Gancho tiene un catálogo público de bolsos, un carrito, una sección de contacto y un panel privado. Los textos para visitantes están en español. La tienda y el panel usan HTML, CSS y JavaScript, con el SDK web de Firebase y sin paso de compilación.

## Estructura

- `docs/REQUERIMIENTOS.md` define el alcance y la validación de la tienda.
- La tienda está en `static/index.html`, el panel en `static/admin/` y los módulos compartidos en `static/js/`. Mantén juntos los archivos públicos y acuerda cualquier carpeta nueva de primer nivel que no figure en el plan.
- Firestore guarda los productos y el contacto. Firebase Authentication acredita al dueño y las reglas autorizan su UID mediante `privado/admin`. El bucket es privado. La función `fotoPublica` sirve únicamente fotos referenciadas por un producto publicado, sin entregar metadatos ni enlaces de descarga del bucket. Las fotos de migración quedan en `scripts/gancho/bolsos/`, fuera de Hosting.
- El carrito se guarda en el navegador y aplica el stock del modelo a la suma de sus colores. Antes de abrir WhatsApp consulta los productos y usa el número guardado en Contacto, con código de país y solo dígitos. Gancho confirma el stock por color, el envío y la forma de pago por WhatsApp.

## Requerimientos

- Registra cada funcionalidad nueva como `[ ]` en `docs/REQUERIMIENTOS.md`, con un ID correlativo `RF-<n>` y criterios de aceptación verificables. Si falta el requerimiento o es ambiguo, propón el texto y espera su aprobación antes de escribir código.
- Para ajustar una funcionalidad existente, actualiza su RF y tacha el criterio reemplazado. Reabre un RF completado como `[ ]` y marca el criterio nuevo o cambiado como `(pendiente)` hasta verificarlo.
- Corrige los errores de comportamiento con una prueba de regresión. Las erratas y los errores que ya están cubiertos por el RF dejan intacto el requerimiento.
- Marca un RF como `[x]` en el mismo PR que lo implemente, después de verificar todos sus criterios y de que pasen las pruebas aplicables. Conserva los ID y tacha los RF descartados con su motivo.

## Verificación

- Desde la raíz, instala las dependencias con `npm ci`. Ejecuta `npm run local` y, en otra terminal, `npm run cargar`. Abre `http://127.0.0.1:8010/` y `http://127.0.0.1:8010/admin/`. Para la suite automatizada, cierra primero los emuladores manuales y, con Chrome instalado, ejecuta `npm run verificar`. Consulta [la guía local y de publicación](docs/GANCHO-FIREBASE.md).
- Antes de cada commit, ejecuta las comprobaciones aplicables y corrige o reporta los fallos. Cubre el caso esperado y el error principal de cada cambio de comportamiento cuando corresponda. Usa datos ficticios y servicios locales para las pruebas. Conserva la cobertura de las pruebas existentes.
- Si se incorpora CI para la web, conserva el nombre del job `Tests` y ejecuta las comprobaciones acordadas para el sitio. `templates/ci.yml` es una referencia para proyectos Python con pytest. Conserva la cobertura y los pasos del workflow al corregir fallos.

## Secretos

- Nunca leas, muestres ni commitees `.env`. Mantén fuera de Git los secretos, las bases locales y los entornos virtuales. Usa datos ficticios en ejemplos y pruebas.
- Si se incorpora una variable de entorno, documéntala en este archivo y en `.env.example` con un valor ficticio. Si detectas un secreto versionado, informa del hallazgo sin exponer su valor.

## Git y autoría

- Trabaja en una rama por tarea. Los cambios a `main` se integran por PR con revisión de otra persona y las comprobaciones aplicables aprobadas. Evita `git stash` sin identificar la entrada cuando haya worktrees.
- Haz commit, push y PR solo cuando te lo pidan. El merge lo realiza una persona tras la revisión. Usa prefijos convencionales en commits y cita los RF relevantes y su verificación en el PR.
- Antes de commitear, revisa `git status --short` y `git diff --staged`. Informa de cambios que queden fuera de lo pedido.
- Solo figuran autores humanos en commits, PR y archivos. Omite firmas y líneas de coautoría de agentes. Comprueba la autoría con `git log -1` antes del push.
- Actualiza este archivo en el mismo PR que cambie la estructura, los comandos, las variables de entorno o las reglas de negocio.
