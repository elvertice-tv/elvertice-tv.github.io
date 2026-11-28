# EL VÉRTICE — guía completa

Web estática para un medio independiente. La identidad usa los colores del logo: negro, amarillo crema y coral. Incluye portada, secciones, filtros, gráfico de datos, newsletter de demostración y diseño responsive.

## Publicarla gratis con GitHub Pages

1. Entra en [github.com](https://github.com), crea una cuenta gratuita y confirma tu correo.
2. Pulsa **New repository** y ponle, por ejemplo, `el-vertice-web`.
3. Selecciona **Public** y crea el repositorio.
4. Dentro del repositorio, pulsa **Add file → Upload files**.
5. Sube `index.html`, `styles.css`, `app.js` y la carpeta completa `assets/`.
6. Pulsa **Commit changes**.
7. Abre **Settings → Pages**.
8. En **Build and deployment**, selecciona **Deploy from a branch**.
9. Elige la rama `main`, la carpeta `/root` y pulsa **Save**.
10. GitHub generará una dirección parecida a `https://tuusuario.github.io/el-vertice-web/`.

Cada cambio que subas con **Commit changes** volverá a publicar la web automáticamente.

## Cómo escribir artículos ahora

Esta primera versión es estática. Para cambiar los titulares debes editar `app.js`:

1. Abre `app.js`.
2. Busca `const stories`.
3. Cambia `cat`, `title`, `desc` y `time`.
4. Guarda el archivo y vuelve a subirlo a GitHub.

Ejemplo:

```js
{cat:'Política', title:'Tu titular', desc:'Una entradilla breve.', time:'7 min de lectura'}
```

Para añadir artículos completos, la siguiente mejora debe crear páginas individuales, imágenes destacadas, autor, fecha, etiquetas y un buscador real.

## Opción cómoda para escribir sin tocar código: WordPress

1. Crea una cuenta en [wordpress.com](https://wordpress.com).
2. Crea un sitio nuevo.
3. En el panel entra en **Entradas → Añadir nueva**.
4. Escribe el artículo, añade imagen, categoría y etiquetas.
5. Pulsa **Publicar**.

El plan gratuito sirve para probar el proyecto, aunque limita el dominio, algunas plantillas y ciertas funciones. Para un medio serio, lo habitual es usar WordPress con dominio propio y alojamiento económico.

## Opción editorial: Ghost

Ghost es especialmente bueno si el centro del proyecto será el periodismo, la newsletter y las membresías. Tiene editor limpio, autores, etiquetas y suscripciones. Es más profesional para un medio, pero normalmente requiere pagar el servicio o instalarlo en un servidor propio.

## Plan recomendado

### Fase 1 — cero euros

- Publicar esta versión en GitHub Pages.
- Crear correo y redes sociales con el mismo nombre.
- Editar titulares en `app.js`.
- Usar un formulario externo gratuito para la newsletter.

### Fase 2 — publicar cómodamente

- Migrar el diseño a WordPress o Ghost.
- Crear categorías: Política, Economía, Territorios, Datos, Cultura e Ideas.
- Añadir autores, páginas individuales, buscador, archivo y etiquetas.
- Conectar una newsletter real.

### Fase 3 — profesionalizar

- Comprar dominio propio.
- Añadir transparencia, financiación, metodología y contacto.
- Configurar copias de seguridad, analítica respetuosa con la privacidad y SEO.
- Integrar los vídeos en la portada o en “Sobre el proyecto”.

## Recursos

- `assets/logo-cropped.png`: logo recortado para la web.
- `assets/logo.png`: archivo original proporcionado.
- `assets/entradilla-el-vertice.mp4`: entradilla.
- `assets/creacion-logo.mp4`: creación del logo.
- `assets/edicion-pantallas.mp4`: edición de textos y pantallas.

El gráfico de alquiler es una maqueta visual. Antes de publicarlo como dato periodístico hay que sustituirlo por cifras reales, fecha de actualización y enlace a la fuente.

## Datos definitivos recibidos

- Nombre: **El Vértice**.
- Correo: **elverticetelevision@gmail.com**.
- Financiación declarada: **0 €**.
- Equipo: pendiente de concretar.
- Edición: usuarios autorizados con contraseña.
- Dominio y alojamiento: opciones gratuitas hasta que exista una URL definitiva.

Se han añadido `aviso-legal.html`, `privacidad.html` y `cookies.html` como textos base. Antes de lanzar públicamente conviene revisarlos con asesoramiento legal y completar la identidad del titular, domicilio o datos equivalentes que correspondan.

## Panel editorial gratuito

Abre `admin.html` desde la web o pulsa **Panel editorial** en la cabecera. Allí tienes cuatro zonas:

- **Nuevo artículo**: titular, sección, entradilla, texto e imagen.
- **Imagen en directo**: enlace de YouTube Live, Twitch u otro reproductor.
- **Programación**: hora, nombre y descripción de cada programa.
- **A la carta**: enlace y descripción de cada vídeo.

Este panel usa el almacenamiento del navegador, por lo que es una herramienta de gestión local y gratuita. Los datos se guardan en el dispositivo donde los introduces; no se sincronizan entre ordenadores. Para que un artículo o un cambio sea público para todo el mundo hay que incorporarlo al proyecto y volver a subirlo a GitHub Pages.

## Estructura multipágina

- `index.html`: portada.
- `hemeroteca.html`: archivo filtrable de artículos.
- `articulo.html`: página individual de cada artículo.
- `directo.html`: reproductor y enlace de emisión.
- `programacion.html`: parrilla completa.
- `carta.html`: archivo audiovisual.
- `transparencia.html`: quiénes somos, financiación y correcciones.
- `admin.html`: panel editorial.

### Cómo conectar el panel de forma profesional

El panel editorial publica artículos y tribunas directamente en GitHub Pages. Entra en `login.html`, configura un token de GitHub con permiso de lectura y escritura para `elvertice-tv/elvertice-tv.github.io` y usa «Nueva pieza». El token se guarda únicamente durante la sesión del navegador. Las imágenes JPG, PNG y WebP se suben a `assets/articles/` y los textos se guardan en `content/articles.json`.

La newsletter queda preparada con un flujo gratuito por correo: el botón abre un mensaje dirigido a `elverticetelevision@gmail.com` para gestionar manualmente la lista hasta conectar un proveedor especializado.

## Acceso al panel

La entrada pública del panel es `login.html`. Esta instalación de demostración usa:

- Usuario: `redaccion`
- Contraseña: `elvertice2026`

Puedes cambiar ambos valores al principio de `login.js`. Este acceso evita que el panel aparezca directamente en la navegación pública, pero no es seguridad de servidor: en una web estática el código de la contraseña puede ser inspeccionado. Para proteger de verdad el panel hay que conectarlo a un CMS o a un servicio con autenticación del lado del servidor.

## Pantalla de entrada

La entradilla aparece como bloqueo inicial en todas las páginas. El texto no se repite encima del vídeo: el único acceso es un pequeño botón camuflado en la esquina inferior derecha. Al pulsarlo aparece el campo de contraseña.

Contraseña de entrada aceptada: `el vértice 2026` (también funciona `el vertice 2026` o `elvertice2026`).
