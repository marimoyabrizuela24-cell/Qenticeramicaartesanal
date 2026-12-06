# Espacio Qenti - Cerámica artesanal

Sitio web de **Espacio Qenti** para mostrar productos y servicios de cerámica artesanal.

- **Remoto:** https://github.com/marimoyabrizuela24-cell/Qenticeramicaartesanal.git
- **Rama principal:** `main`
- **Carpeta local:** `C:\IAGenerativa\Qenticeramicaartesanal`

## Cómo ver la página

Abrí `index.html` con doble clic en el Explorador de Windows (funciona sin conexión ni servidor).
Si querés servirla localmente:

```powershell
python -m http.server 8124 --directory "C:\IAGenerativa\Qenticeramicaartesanal"
```

y entrá a http://localhost:8124

## Estructura

| Archivo / carpeta | Descripción |
| --- | --- |
| `index.html` | Página principal: inicio, productos, servicios (intensivos y cumpleaños), sobre el espacio y contacto. |
| `styles.css` | Estilos del sitio (paleta cálida/tierra, diseño responsive). |
| `script.js` | Menú móvil, año del pie y mensaje de WhatsApp prellenado según el servicio consultado. |
| `img/` | Imágenes de productos extraídas del documento Word. |
| `productos de cerámica.docx` | Documento Word fuente con imágenes y descripciones de productos. |
| `README.md` | Este archivo: descripción, estructura e historial de cambios. |
| `HISTORIAL.md` | Registro de trabajo: qué se pidió, qué se hizo y pendientes de cada tarea. |

### Productos (desde `productos de cerámica.docx`)

| Imagen | Producto | Descripción |
| --- | --- | --- |
| `img/porta-sahumerios.jpg` | Porta sahumerios | Pieza para acompañar momentos de pausa; mantiene el sahumerio en su lugar y recoge las cenizas. |
| `img/porta-espiral.jpg` | Porta espiral | Porta espiral hecho a mano, ideal para exteriores o espacios ventilados. |
| `img/organizador.jpg` | Organizador | Organizador para pequeños objetos cotidianos (pinceles, utensilios, lápices, etc.). |

### Servicios

- **Intensivos de cerámica:** encuentros para aprender técnicas básicas de modelado y llevarse una pieza hecha a mano.
- **Cumpleaños de cerámica:** celebración creativa con actividad guiada; cada invitado se lleva su pieza.

## Datos a reemplazar antes de publicar

- El número de WhatsApp `5491100000000` es provisorio: está en `index.html` (enlace de contacto) y en `script.js` (constante `baseWa`).
- El usuario de Instagram `@espacioqenti` es provisorio: está en `index.html`.

## Historial de modificaciones

| Fecha | Cambio |
| --- | --- |
| 2026-12-03 | Creación del repositorio con el `README.md` inicial (`# Qenticeramicaartesanal`). |
| 2026-12-03 | Se documenta el proyecto en el `README.md` (estructura, datos del repo e historial) y se agrega `HISTORIAL.md`. |
| 2026-12-03 | Se agrega `productos de cerámica.docx` (documento con imágenes de productos) y se actualiza el `README.md`. |
| 2026-12-03 | Se crea la página web "Espacio Qenti" (`index.html`, `styles.css`, `script.js`) con productos/servicios tomados del Word e imágenes en `img/`. |

## Cómo mantener este archivo

- Cada cambio en el repositorio (archivos nuevos, ediciones, correcciones) suma una fila en **Historial de modificaciones** con la fecha y una descripción breve.
- Si cambia la estructura de carpetas o archivos, se actualiza también la tabla **Estructura**.
- El detalle de cada tarea (pedido, acciones y pendientes) va en `HISTORIAL.md`.
