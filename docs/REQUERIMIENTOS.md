# Requerimientos · Tienda de bolsos

Estado de los RF · `[x]` implementado y verificado · `[ ]` pendiente o en curso · `~~tachado~~` descartado.

## Primera versión

Una página pública en español con el catálogo de bolsos y una sección con los datos de contacto de Gancho. La tienda permite preparar pedidos con un carrito local y enviarlos por WhatsApp. La disponibilidad, el envío y el pago se acuerdan con Gancho por WhatsApp. El dueño administra el catálogo y el contacto desde el panel privado.

## Catálogo y contacto

- [x] **RF-1 · Consultar el catálogo de bolsos**
  - ~~**CA1.** Al abrir la página principal, se ven al menos tres tarjetas de bolsos de ejemplo. Cada tarjeta muestra una foto que carga correctamente, un nombre y un precio con moneda visible. Cada foto tiene texto alternativo que describe el bolso.~~
  - ~~**CA2.** Un aviso visible junto al catálogo identifica los productos, las fotos y los precios como datos de ejemplo.~~
  - ~~**CA3.** La página muestra Anturio, Cayena, Clavel, Heliconia y Orquídea, cada uno con foto principal que carga, texto alternativo descriptivo y precio unitario en COP.~~
  - **CA3.** Al cargar la tienda, cada producto publicado aparece con su nombre, precio en COP, foto principal guardada y texto alternativo descriptivo. Después de guardar cambios de precio o foto en el panel, al recargar se muestran los nuevos valores.
  - **CA4.** Cada tarjeta presenta una sola vez el total disponible para su modelo.

- [x] **RF-2 · Consultar la página desde celular y escritorio**
  - **CA1.** A 320 y 390 píxeles CSS de ancho, las tarjetas se apilan en una columna y se puede leer el catálogo y el contacto sin desplazamiento horizontal ni texto cortado.
  - **CA2.** A 1280 píxeles CSS de ancho, el catálogo muestra varias columnas. Las fotos, los nombres y los precios se ven completos y la sección de contacto sigue accesible en la misma página.

- [x] **RF-3 · Consultar la sección de contacto**
  - **CA1.** La página incluye una sección titulada «Contacto». Un enlace «Contacto» al inicio de la página lleva a esa sección y se puede activar con el teclado.
  - ~~**CA2.** La sección muestra `contacto@example.com` como texto y lo identifica visiblemente como correo de ejemplo.~~
  - ~~**CA3.** La sección muestra «@gancho_bga», «ganchobga@gmail.com» y «Gancho en Facebook» con los destinos `https://www.instagram.com/gancho_bga/`, `mailto:ganchobga@gmail.com` y `https://www.facebook.com/profile.php?id=61574765424332&locale=es_LA`, respectivamente. También muestra «Bucaramanga, Santander, Colombia». Se retiran el correo de ejemplo y su aviso.~~
  - **CA3.** Al recargar la tienda se muestran el correo, ubicación, Instagram, Facebook y WhatsApp guardados en el panel. Los enlaces abren los destinos guardados. Si se deshabilitan los pedidos dejando WhatsApp vacío, desaparece su enlace de contacto.
  - ~~**CA4.** Los tres enlaces reciben foco visible con Tab y se activan con Enter. El texto de contacto se lee completo a 320, 390 y 1280 píxeles CSS, sin desplazamiento horizontal.~~
  - **CA4.** Cada enlace de contacto recibe foco visible con Tab y se activa con Enter. El contacto se lee completo a 320, 390 y 1280 píxeles CSS, sin desplazamiento horizontal.

- [x] **RF-4 · Filtrar por modelo**
  - ~~**CA1.** Al seleccionar un color se muestran los modelos que lo tienen registrado. «Todos» restaura las cinco tarjetas.~~
  - **CA2.** El filtro conserva el precio y el total disponible de cada modelo visible.
  - ~~**CA3.** «Todos» aparece seleccionado al abrir el catálogo. Al seleccionar un modelo, solo se muestra su tarjeta. Volver a «Todos» restaura las cinco tarjetas.~~
  - **CA3.** «Todos» aparece seleccionado al abrir el catálogo y muestra todos los modelos publicados. Cada opción por modelo muestra su tarjeta. Al ocultar un producto y recargar, su tarjeta y su opción desaparecen.

- [x] **RF-5 · Consultar la ficha y sus variantes**
  - **CA1.** Al activar una tarjeta se abre una ficha con foto grande, nombre, precio, total por modelo y muestras de color.
  - **CA2.** Con toque o teclado, cada muestra actualiza la foto y el nombre del color y resalta la selección.
  - **CA3.** Cada variante con foto se puede previsualizar. Se indica «Disponibilidad por confirmar» mientras falte confirmar el stock del color y «Disponible» si el stock está confirmado.

- [x] **RF-6 · Explorar bolsos destacados**
  - ~~**CA1.** Entre el encabezado y el catálogo aparece un banner amplio con las fotos principales del catálogo para Anturio, Cayena y Heliconia. Cada diapositiva muestra el nombre del modelo y un botón «Ver bolso». El diseño usa los colores, la tipografía y el estilo de Gancho.~~
  - **CA1.** El carrusel conserva el diseño de Gancho y muestra Anturio, Cayena y Heliconia en ese orden mientras estén publicados, con la foto principal actual, nombre y botón «Ver bolso». Los indicadores corresponden a las diapositivas visibles. Con un destacado se muestra una diapositiva sin controles de navegación ni rotación. Con cero se oculta el carrusel.
  - ~~**CA2.** El carrusel empieza en Anturio y avanza manualmente. Las flechas laterales permiten ir a la diapositiva anterior y siguiente. Tres indicadores permiten elegir una diapositiva y distinguir la activa. Todos los controles funcionan con toque y teclado y muestran el foco al navegar con teclado.~~
  - ~~**CA2.** El carrusel empieza en Anturio y avanza cada cinco segundos. Las flechas y los tres indicadores permiten elegir una diapositiva manualmente y distinguir la activa. El botón «Pausar» / «Reanudar» controla el avance automático. La rotación se suspende con el puntero sobre el carrusel, al navegar con teclado dentro del carrusel o mientras una ficha está abierta. Con movimiento reducido, empieza en pausa. Todos los controles funcionan con toque y teclado y muestran el foco al navegar con teclado.~~
  - **CA2.** El carrusel arranca en el primer destacado publicado y recorre los publicados cada cinco segundos. Conserva las pausas por puntero, foco y ficha abierta, el botón de pausa y reanudación y el arranque en pausa con movimiento reducido.
  - **CA3.** Cada botón «Ver bolso» abre la ficha del modelo mostrado con su paleta de colores, incluso si el catálogo está filtrado por otro modelo.
  - ~~**CA4.** A 320, 390 y 1280 píxeles CSS cargan las tres imágenes y funcionan ambos tipos de controles y los tres botones «Ver bolso». A 320 y 390 píxeles se ve completo cada bolso, sin desplazamiento horizontal. En los tres anchos, el filtro sigue mostrando el modelo seleccionado y las muestras de color siguen cambiando la foto de su ficha.~~
  - **CA4.** A 320, 390 y 1280 píxeles CSS cargan las fotos de los publicados y funcionan los controles con toque y teclado y foco visible. En móvil se ve completo cada bolso sin desplazamiento horizontal. Se conservan el filtro y los cambios de foto por color.

## Carrito y pedidos por WhatsApp

- [x] **RF-7 · Agregar bolsos al carrito**
  - **CA1.** Cada ficha del catálogo de Gancho permite elegir un color y agrega una unidad del modelo y color seleccionados al pulsar «Agregar al carrito». Si la combinación ya existe, aumenta su cantidad. Dos colores del mismo modelo aparecen en líneas independientes.
  - **CA2.** Cuando la disponibilidad de un color está por confirmar, la ficha y la línea del carrito indican que el dueño confirmará el stock por WhatsApp.

- [x] **RF-8 · Revisar y editar el carrito**
  - **CA1.** Un acceso visible lleva al carrito. Cada línea muestra modelo, color, cantidad, precio unitario y subtotal. Cambiar cantidades o retirar productos actualiza el total de productos en COP.
  - **CA2.** Al agregar o aumentar cantidades de un modelo con stock confirmado solo a nivel de modelo, la suma de las cantidades de todos sus colores respeta ese límite. Si una operación lo supera, se informa del límite y se conserva la cantidad anterior.
  - **CA3.** Al recargar, se conservan las líneas y cantidades y los productos retirados siguen fuera del carrito.

- [x] **RF-9 · Preparar un pedido por WhatsApp**
  - **CA1.** Con productos en el carrito y un número configurado, «Pedir por WhatsApp» abre `https://wa.me/NUMERO_WHATSAPP` con un mensaje que enumera modelos, colores y cantidades, y muestra el total de productos en COP.
  - **CA2.** El cliente revisa y envía el mensaje desde WhatsApp. La página explica que el dueño confirmará allí la disponibilidad, el envío y la forma de pago.
  - ~~**CA3.** El número se configura en un solo lugar, documentado, en formato internacional con solo dígitos. Si falta el número o el carrito está vacío, el botón permanece deshabilitado.~~
  - **CA3.** El botón «Pedir por WhatsApp» usa el mismo número de Contacto guardado en Firestore. El destino usa formato internacional con solo dígitos. Si falta el número o el carrito está vacío, el botón permanece deshabilitado.
  - **CA4.** Antes de abrir WhatsApp, cada intento vuelve a consultar en el servidor el contacto y los productos del carrito. Si cambia un precio o la disponibilidad, se muestran los cambios y se recalculan los importes. Se pide una nueva confirmación explícita antes de abrir WhatsApp. Las líneas ocultas, agotadas o que excedan el stock quedan señaladas y bloquean el pedido hasta corregirlas. El stock por modelo se compara con la suma de todos sus colores. Si falla la consulta, se muestra un aviso que permite reintentar y se bloquea la apertura.

**Verificación del carrito.** Repetir el flujo a 320, 390 y 1280 píxeles CSS. Agregar dos colores del mismo modelo, volver a agregar uno de ellos, editar cantidades, intentar superar el stock compartido de un modelo, retirar una línea y recargar. Revisar subtotales, total, avisos de disponibilidad y persistencia. Interceptar la apertura de WhatsApp para inspeccionar el número y el mensaje sin enviar el pedido. Verificar que el botón esté deshabilitado con el carrito vacío y también con productos si falta el número.

**Resultado.** Chrome verificó el flujo completo con toque emulado a 320 y 390 píxeles CSS y con ratón a 1280. La URL capturada contenía los dos colores de Clavel, sus cantidades y el total de $174.000 COP. Con el número vacío en la prueba, el botón quedó deshabilitado aunque hubiera productos en el carrito.

**Configuración.** El dueño cambia el número en Contacto desde `/admin/`. Dejarlo vacío deshabilita los pedidos.

## Estructura

`static/` contiene la tienda y el panel. El navegador carga el SDK web de Firebase. Firestore guarda el catálogo y el contacto. Cloud Storage guarda las fotos y `fotoPublica` sirve las que están vinculadas a modelos publicados. La carga inicial se encuentra en `scripts/gancho/`. Consulta [la guía local y de publicación](GANCHO-FIREBASE.md).

## Plan de verificación

1. Cargar los datos y ejecutar los emuladores indicados en [AGENTS.md](../AGENTS.md#verificación) y abrir la página principal. Confirmar que las fotos cargan y que las cinco tarjetas cumplen RF-1. Revisar el texto alternativo en el inspector.
2. Usar el modo adaptable del navegador a 320, 390 y 1280 píxeles CSS. Recorrer la página completa y comprobar la distribución, la legibilidad y el acceso al contacto según RF-2.
3. Usar Tab hasta el enlace «Contacto» y pulsar Enter. Confirmar que lleva a la sección. A los tres anchos de RF-2, comprobar los textos y destinos de RF-3, la legibilidad y el foco visible. Activar los enlaces con Enter.
4. Ejecutar el flujo de RF-7 a RF-9 en los tres anchos indicados.
5. Seleccionar cada modelo y comprobar que solo se muestra su tarjeta. Volver a «Todos» y confirmar que se muestran cinco tarjetas.
6. En móvil y escritorio, abrir las fichas y comprobar sus datos. Con toque y teclado, seleccionar muestras y verificar que cambian la foto, el nombre, el indicador activo y el estado de disponibilidad.
7. A 320, 390 y 1280 píxeles CSS, comprobar la carga de las tres fotos de destacados, la selección con flechas e indicadores y el foco al navegar con Tab. Filtrar por Clavel y abrir cada ficha desde «Ver bolso». Confirmar que abre el modelo correcto, que sus muestras cambian la foto y que Clavel sigue seleccionado al cerrar.
8. En esos mismos anchos, comprobar que la rotación comienza en Anturio, cambia cada cinco segundos y vuelve a Anturio después de Heliconia. Probar «Pausar» y «Reanudar», las pausas por puntero, foco de teclado y ficha abierta, y el arranque en pausa con movimiento reducido.

**Resultado de la V1.** Chrome en modo sin interfaz, vía servidor HTTP local, verificó los tres RF a 320, 390 y 1280 píxeles CSS. En cada ancho cargaron las tres fotos, sin errores HTTP ni desplazamiento horizontal. El catálogo mostró una columna a 320 y 390 píxeles y tres a 1280. Tab enfocó el enlace «Contacto» y Enter navegó a la sección. Se verificaron los textos de ejemplo y la ausencia de controles de compra.

**Actualización del catálogo.** Se comprobó la carga de las cinco fotos, los precios unitarios, los totales por modelo, los siete colores y la restauración de las cinco tarjetas con «Todos». En Chrome, el catálogo conservó una columna en la vista móvil y tres en escritorio.

**Filtro por modelo y fichas.** En Chrome a 390 y 1280 píxeles CSS se verificaron las cinco opciones de modelo y «Todos». Se abrió la ficha de Heliconia y se seleccionó Blanco con toque y teclado. Se comprobaron la foto blanca, la muestra activa, el precio, el total por modelo y el mensaje de disponibilidad. También se verificó la carga de las veinte fotos de variantes.

**Carrusel de destacados.** En Chrome a 320, 390 y 1280 píxeles CSS se comprobó el arranque en Anturio, la carga de las tres fotos, la navegación con flechas e indicadores, el foco visible y la apertura de las tres fichas mientras Clavel seguía filtrado. Se probaron los cinco filtros, la restauración con «Todos» y el cambio de foto con las muestras de las tres fichas destacadas.

**Rotación automática.** En los tres anchos, Chrome verificó el ciclo de cinco segundos, las pausas, la reanudación y el arranque en pausa con movimiento reducido. Se repitieron las pruebas de navegación manual, carga de fotos, filtro y fichas.

## Panel de administración

- [x] **RF-10 · Acceder al panel privado**
  - **CA1.** En `/admin/`, el dueño inicia sesión con correo y contraseña mediante Firebase Authentication y puede abrir Productos y Contacto. Al cerrar sesión vuelve al formulario.
  - **CA2.** Una sesión ausente, una contraseña incorrecta y una cuenta autenticada distinta de la del dueño impiden acceder a las funciones administrativas.
- [x] **RF-11 · Administrar productos y fotos**
  - **CA1.** Productos lista también los modelos ocultos y muestra foto principal, nombre, precio en COP, disponibilidad y estado publicado u oculto.
  - **CA2.** El dueño puede crear y editar un modelo, cambiar su foto principal, registrar colores y subir o reemplazar la foto de un color, así como publicar u ocultar el modelo. Se muestra una vista previa antes de guardar y una confirmación visible cuando los cambios persisten. Al recargar se conservan.
  - **CA3.** Se rechazan nombre vacío, precio distinto de un entero positivo en COP, total distinto de un entero no negativo e imágenes que excedan el límite documentado o usen un formato distinto de JPEG, PNG o WebP. Si falla una carga, se avisa y el catálogo conserva los datos y fotos de la última versión guardada.
  - **CA4.** El dueño puede dejar pendiente la disponibilidad de un color. Guardar una foto o un color pendiente conserva el total confirmado por modelo y la ficha muestra que Gancho confirmará ese color.
- [x] **RF-12 · Administrar el contacto**
  - **CA1.** El dueño puede editar y guardar correo, ubicación, URL de Instagram, URL de Facebook y WhatsApp. Al guardar se muestra una confirmación y al recargar aparecen los valores guardados.
  - **CA2.** Se comprueba el formato del correo, la ubicación contiene texto y los enlaces usan HTTPS en el dominio de su red social. WhatsApp acepta de 7 a 15 dígitos internacionales con un primer dígito distinto de cero, o queda vacío para deshabilitar pedidos. Se identifica cada campo inválido y se conservan los valores previamente publicados.
- [x] **RF-13 · Migrar el catálogo y el contacto de Gancho**
  - **CA1.** La carga inicial reproduce las cinco fotos principales, las veinte fotos por color y los textos alternativos de la referencia. Los precios y totales respectivos son Anturio $60.000 y 6, Cayena $58.000 y 8, Clavel $58.000 y 3, Heliconia $58.000 y 7, y Orquídea $58.000 y 5. La disponibilidad de las veinte variantes queda pendiente.
  - **CA2.** La carga inicial conserva el contacto y el número de pedidos de la referencia. La validación local usa un número de prueba y captura el destino de WhatsApp sin enviar un pedido. Volver a ejecutar la carga conserva las ediciones hechas desde el panel.
  - **CA3.** En móvil y escritorio se verifica RF-2 y RF-5. El catálogo conserva estilo, diseño, carrusel, filtro y fichas por color. Un carrito local creado con la versión anterior conserva sus líneas válidas.
- [x] **RF-14 · Aplicar permisos en Firebase**
  - **CA1.** Sin sesión, el público puede leer la ficha de contacto, los productos publicados y sus fotos publicadas. Las lecturas directas de un producto oculto o sus fotos, así como de fotos sin publicar, se deniegan.
  - **CA2.** Las reglas de Firestore y Cloud Storage autorizan cambios únicamente al UID de la cuenta administradora. Con los emuladores se comprueba que un visitante y una cuenta autenticada ajena reciben denegación al intentar escribir directamente productos o contacto y al subir o reemplazar fotos. La cuenta administradora completa las mismas operaciones con datos válidos.

### Verificación del panel

- Probar inicio y cierre de sesión, creación y edición de productos y validación de Contacto. Comprobar que un cambio de precio, foto principal, foto por color, visibilidad y WhatsApp llega a la tienda.
- Probar el pedido tras cambios de precio o disponibilidad, un producto oculto y un fallo de consulta. Capturar la navegación a WhatsApp sin enviar el pedido.
- Verificar lecturas y escrituras directas con y sin permisos. La función de fotos responde solo por archivos vinculados a productos publicados y las reglas de Storage protegen el acceso directo al bucket.

**Resultado del panel.** Las cinco pruebas de Playwright pasaron con Chrome y Firebase Local Emulator Suite. La suite verificó el catálogo, el filtro, las fichas y el carrito a 320, 390 y 1280 píxeles CSS, y encontró que las veinte fotos por color coinciden byte a byte con la carga inicial. También comprobó el acceso del dueño, las denegaciones directas de Firestore y Storage, el alta y la edición, la recuperación tras una carga denegada, el ocultamiento, los cambios de WhatsApp, la revalidación del precio y del stock, la respuesta ante un fallo de consulta y la conservación de cambios al repetir la carga. Se capturó el destino de WhatsApp sin enviar el mensaje.
