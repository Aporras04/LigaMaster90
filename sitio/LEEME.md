# Sitio web: Fundación Liga Master 90

Sitio estático (HTML, CSS y JavaScript) en español con botón para cambiarlo a inglés. Para el formulario de aportes, el hosting necesita PHP.

## Cómo subirlo al hosting

Suba **todo el contenido de esta carpeta `sitio/`** a la carpeta pública del hosting (`public_html`, `www` o `htdocs`) por el administrador de archivos o por FTP. `index.html` es la página de inicio.

No suba la carpeta `.taste-skill` (solo se usa para revisar el diseño).

## Antes de publicar: datos por completar

| Qué | Dónde |
|---|---|
| Número de WhatsApp, correo y redes sociales | `assets/js/config.js` |
| Correo que recibe los formularios y correo remitente (debe ser del dominio del sitio) | arriba de `enviar.php` |
| Datos bancarios y texto de la plantilla para el donante | `correo/plantilla-aporte.html` (español) y `correo/plantilla-aporte-en.html` (inglés) |
| Historia, misión y visión reales | `nosotros.html` (textos marcados con comentarios) |
| Borrar los bloques de muestra (marcados con "Ejemplo") | `datos/ayudas.js` y `datos/noticias.js` |
| Revisar el texto de privacidad | `privacidad.html` |

## Cómo publicar una ayuda o una noticia

1. Suba la foto a `img/ayudas/` o `img/noticias/` (unos 1200 px de ancho, en formato .jpg).
2. Abra `datos/ayudas.js` o `datos/noticias.js`, copie un bloque `{ ... }` y péguelo **arriba** de los demás.
3. Cambie la fecha, el tipo, el título, el texto y el nombre de la foto. Guarde y suba el archivo.

La página de inicio muestra sola las 3 ayudas y las 3 noticias más recientes. Una noticia de tipo `campana` muestra el botón "Aportar a esta campaña", que abre el formulario con esa campaña ya elegida.

## Cómo reemplazar las fotos y el logo

Las imágenes actuales son provisionales (fondos azules con líneas de cancha). Reemplace cada archivo por una foto real **con el mismo nombre**:

| Archivo | Qué foto poner | Tamaño |
|---|---|---|
| `img/inicio-portada.jpg` | Foto principal: el equipo o una entrega. El lado izquierdo debe ser oscuro y despejado, porque ahí va el texto blanco | 2400 × 1500 |
| `img/nosotros-historia.jpg` | El grupo de ex jugadores | 1600 × 1200 |
| `img/ayuda-exjugadores.jpg` | Apoyo a ex jugadores o un partido benéfico | 1600 × 1200 |
| `img/ayuda-comunidad.jpg` | Una entrega a familias o a una escuela de fútbol | 1600 × 1200 |
| `img/apoyanos.jpg` | Voluntarios preparando donaciones | 1600 × 1200 |
| `img/cierre.jpg` | Foto ancha del equipo en la cancha | 2400 × 1200 |
| `img/logo.svg` y `favicon.svg` | El logo de la fundación (también puede ser .png si cambia la ruta en las páginas) | cuadrado |

Publique fotos de personas solo con su permiso.

## Cómo funciona el formulario de aporte

1. El donante elige aporte único o mensual, el monto y el destino, y deja su nombre, su correo y, si quiere, su WhatsApp.
2. `enviar.php` envía al donante la plantilla de correo con los datos bancarios.
3. La fundación recibe un correo con los datos y un botón **"Responder por WhatsApp con la plantilla"**, que abre el chat con el donante y el mensaje ya escrito.
4. Cada formulario se guarda también en `registros/aportes.csv`, que se abre con Excel. Esa carpeta está protegida y no se puede abrir desde el navegador.

Para que WhatsApp envíe mensajes de forma automática, sin que nadie pulse un botón, se necesita la API de WhatsApp Business (servicio pagado de Meta). Este sitio no la usa.

## Cambiar los textos en inglés

Cada texto en español tiene al lado su traducción en el atributo `data-en="..."`. Si cambia un texto, cambie también su `data-en`.
