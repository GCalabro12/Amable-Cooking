# Amable Cooking

Lista de la compra y recetas. App web de la familia **Amable** · by Práctica Integral with Grow Panel.

- **Un solo archivo:** `index.html` (HTML, CSS y JavaScript, sin librerías). Funciona sin conexión con `sw.js`.
- **Datos:** solo en el dispositivo, en `localStorage` (`amablecooking-datos`). Las fotos propias de las recetas, en IndexedDB.
- **Recetas:** recetarios (cada receta puede estar en varios), raciones que recalculan cantidades, ingredientes a la lista de la compra, crear, cambiar y borrar. Las recetas del usuario **no están en el código ni en el repositorio**: llegan de su Worker (`/recetas`) con la misma clave que las imágenes. Al traerlas solo se añaden las que faltan; no se pisan cambios ni vuelven las borradas.
- **Última pantalla:** `amablecooking-pantalla` guarda dónde se dejó la app y se vuelve ahí al abrirla, con el inicio detrás del botón atrás.
- **Iconos:** dibujados para esta app (constante `ICO`).
- **Imágenes del usuario:** ☰ → «Cargar mis imágenes» lee un archivo del usuario (`{app, tipo:'imagenes', img:{clave: webp en base64}}`) y lo guarda solo en el dispositivo (IndexedDB). El archivo **no se sube al repositorio**. También llegan con un enlace privado (`#imagenes=clave`), que las pide al Worker `amable-cooking-api` de Cloudflare; el enlace se abre en el navegador o se pega en ☰ → «Pegar mi enlace privado»; la clave **nunca va en el código**.
- **Catálogo:** constante `SECCIONES`, con cada producto escrito como `Nombre:icono`.
- **Lista Mercadona:** constante `MERCADONA` (secciones en el orden de la tienda), `MER_FALTA` y `MER_HABITUAL` (lo que se compra a menudo). A quien ya usaba la app se le crea sola una vez; en un dispositivo nuevo, «Nueva lista» → «Mercadona».
- **Versión:** al publicar un cambio se sube en tres sitios: `VERSION` (index.html), `CACHE` (sw.js) y `version.txt`.

Las capturas de referencia de la carpeta local **no se suben al repositorio**.

## Pendiente

- Lista compartida en directo con otra persona (necesita servidor y cuenta).
