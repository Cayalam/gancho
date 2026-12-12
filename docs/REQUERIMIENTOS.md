# Requerimientos · Tienda de bolsos

Estado de los RF · `[x]` implementado y verificado · `[ ]` pendiente o en curso · `~~tachado~~` descartado.

## Primera versión

Una página pública en español con el catálogo de bolsos y una sección de contacto de demostración. El carrito, el proceso de compra y los pagos quedan fuera de la V1.

## Implementados

- [x] **RF-1 · Consultar el catálogo de bolsos**
  - ~~**CA1.** Al abrir la página principal, se ven al menos tres tarjetas de bolsos de ejemplo. Cada tarjeta muestra una foto que carga correctamente, un nombre y un precio con moneda visible. Cada foto tiene texto alternativo que describe el bolso.~~
  - ~~**CA2.** Un aviso visible junto al catálogo identifica los productos, las fotos y los precios como datos de ejemplo.~~
  - **CA3.** La página muestra Anturio, Cayena, Clavel, Heliconia y Orquídea, cada uno con foto principal que carga, texto alternativo descriptivo y precio unitario en COP.
  - **CA4.** Cada tarjeta presenta una sola vez el total disponible para su modelo.

- [x] **RF-2 · Consultar la página desde celular y escritorio**
  - **CA1.** A 320 y 390 píxeles CSS de ancho, las tarjetas se apilan en una columna y se puede leer el catálogo y el contacto sin desplazamiento horizontal ni texto cortado.
  - **CA2.** A 1280 píxeles CSS de ancho, el catálogo muestra varias columnas. Las fotos, los nombres y los precios se ven completos y la sección de contacto sigue accesible en la misma página.

- [x] **RF-3 · Consultar la sección de contacto**
  - **CA1.** La página incluye una sección titulada «Contacto». Un enlace «Contacto» al inicio de la página lleva a esa sección y se puede activar con el teclado.
  - **CA2.** La sección muestra `contacto@example.com` como texto y lo identifica visiblemente como correo de ejemplo.

- [x] **RF-4 · Filtrar por modelo**
  - ~~**CA1.** Al seleccionar un color se muestran los modelos que lo tienen registrado. «Todos» restaura las cinco tarjetas.~~
  - **CA2.** El filtro conserva el precio y el total disponible de cada modelo visible.
  - **CA3.** «Todos» aparece seleccionado al abrir el catálogo. Al seleccionar un modelo, solo se muestra su tarjeta. Volver a «Todos» restaura las cinco tarjetas.

- [x] **RF-5 · Consultar la ficha y sus variantes**
  - **CA1.** Al activar una tarjeta se abre una ficha con foto grande, nombre, precio, total por modelo y muestras de color.
  - **CA2.** Con toque o teclado, cada muestra actualiza la foto y el nombre del color y resalta la selección.
  - **CA3.** Cada variante con foto se puede previsualizar. Se indica «Disponibilidad por confirmar» mientras falte confirmar el stock del color y «Disponible» si el stock está confirmado.

## Estructura de la V1

La página usa HTML semántico, CSS adaptable y fotos locales. Los datos del catálogo están en el HTML.

```text
static/
  index.html
  css/
    estilos.css
  js/
    catalogo.js
  img/
    bolsos/
```

## Plan de verificación

1. Ejecutar el servidor local indicado en [AGENTS.md](../AGENTS.md#verificación) y abrir la página principal. Confirmar que las fotos cargan y que las cinco tarjetas cumplen RF-1. Revisar el texto alternativo en el inspector.
2. Usar el modo adaptable del navegador a 320, 390 y 1280 píxeles CSS. Recorrer la página completa y comprobar la distribución, la legibilidad y el acceso al contacto según RF-2.
3. Usar Tab hasta el enlace «Contacto» y pulsar Enter. Confirmar que lleva a la sección y que el correo está identificado como ejemplo, según RF-3.
4. Recorrer la página y confirmar que el catálogo carece de controles de carrito, compra o pago.
5. Seleccionar cada modelo y comprobar que solo se muestra su tarjeta. Volver a «Todos» y confirmar que se muestran cinco tarjetas.
6. En móvil y escritorio, abrir las fichas y comprobar sus datos. Con toque y teclado, seleccionar muestras y verificar que cambian la foto, el nombre, el indicador activo y el estado de disponibilidad.

**Resultado de la V1.** Chrome en modo sin interfaz, vía servidor HTTP local, verificó los tres RF a 320, 390 y 1280 píxeles CSS. En cada ancho cargaron las tres fotos, sin errores HTTP ni desplazamiento horizontal. El catálogo mostró una columna a 320 y 390 píxeles y tres a 1280. Tab enfocó el enlace «Contacto» y Enter navegó a la sección. Se verificaron los textos de ejemplo y la ausencia de controles de compra.

**Actualización del catálogo.** Se comprobó la carga de las cinco fotos, los precios unitarios, los totales por modelo, los siete colores y la restauración de las cinco tarjetas con «Todos». En Chrome, el catálogo conservó una columna en la vista móvil y tres en escritorio.

**Filtro por modelo y fichas.** En Chrome a 390 y 1280 píxeles CSS se verificaron las cinco opciones de modelo y «Todos». Se abrió la ficha de Heliconia y se seleccionó Blanco con toque y teclado. Se comprobaron la foto blanca, la muestra activa, el precio, el total por modelo y el mensaje de disponibilidad. También se verificó la carga de las veinte fotos de variantes.
