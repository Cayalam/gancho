# Requerimientos · Tienda de bolsos

Estado de los RF · `[x]` implementado y verificado · `[ ]` pendiente o en curso · `~~tachado~~` descartado.

## Primera versión

Una página pública en español con el catálogo de bolsos y una sección de contacto de demostración. El carrito, el proceso de compra y los pagos quedan fuera de la V1.

## Implementados

- [x] **RF-1 · Consultar el catálogo de bolsos**
  - **CA1.** Al abrir la página principal, se ven al menos tres tarjetas de bolsos de ejemplo. Cada tarjeta muestra una foto que carga correctamente, un nombre y un precio con moneda visible. Cada foto tiene texto alternativo que describe el bolso.
  - **CA2.** Un aviso visible junto al catálogo identifica los productos, las fotos y los precios como datos de ejemplo.

- [x] **RF-2 · Consultar la página desde celular y escritorio**
  - **CA1.** A 320 y 390 píxeles CSS de ancho, las tarjetas se apilan en una columna y se puede leer el catálogo y el contacto sin desplazamiento horizontal ni texto cortado.
  - **CA2.** A 1280 píxeles CSS de ancho, el catálogo muestra varias columnas. Las fotos, los nombres y los precios se ven completos y la sección de contacto sigue accesible en la misma página.

- [x] **RF-3 · Consultar la sección de contacto**
  - **CA1.** La página incluye una sección titulada «Contacto». Un enlace «Contacto» al inicio de la página lleva a esa sección y se puede activar con el teclado.
  - **CA2.** La sección muestra `contacto@example.com` como texto y lo identifica visiblemente como correo de ejemplo.

## Estructura de la V1

La página usa HTML semántico, CSS adaptable y fotos locales. Los datos de muestra están en el HTML.

```text
static/
  index.html
  css/
    estilos.css
  img/
    bolsos/
```

## Plan de verificación

1. Tras implementar la web, ejecutar el servidor local indicado en [AGENTS.md](../AGENTS.md#verificación) y abrir la página principal. Confirmar que las fotos cargan, que no hay errores de recursos en el navegador y que todas las tarjetas y el aviso cumplen RF-1. Revisar el texto alternativo en el inspector.
2. Usar el modo adaptable del navegador a 320, 390 y 1280 píxeles CSS. Recorrer la página completa y comprobar la distribución, la legibilidad y el acceso al contacto según RF-2.
3. Usar Tab hasta el enlace «Contacto» y pulsar Enter. Confirmar que lleva a la sección y que el correo está identificado como ejemplo, según RF-3.
4. Recorrer la página y confirmar que el catálogo carece de controles de carrito, compra o pago.

**Resultado de la V1.** Chrome en modo sin interfaz, vía servidor HTTP local, verificó los tres RF a 320, 390 y 1280 píxeles CSS. En cada ancho cargaron las tres fotos, sin errores HTTP ni desplazamiento horizontal. El catálogo mostró una columna a 320 y 390 píxeles y tres a 1280. Tab enfocó el enlace «Contacto» y Enter navegó a la sección. Se verificaron los textos de ejemplo y la ausencia de controles de compra.
