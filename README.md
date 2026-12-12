# AOC Studio — web

Portfolio y revista digital de **AOC Studio**, en inglés (idioma principal), castellano y catalán. Web estática hecha con [Astro](https://astro.build): el resultado son archivos HTML, CSS, JavaScript e imágenes que funcionan en cualquier servidor, sin base de datos ni PHP.

> La guía paso a paso para publicar y actualizar la web, pensada para no programadores, está en el documento «Guía de publicación y mantenimiento». Este README es la referencia técnica.

---

## 1. Estructura

```
aoc-studio/
├── public/                  Archivos que se copian tal cual (favicon, imagen para redes, .htaccess)
├── src/
│   ├── config/site.ts       ★ Nombre, dominio, correo, Instagram, interruptores (Services), categorías
│   ├── i18n/ui.ts           ★ Textos de la interfaz (menú, botones, etiquetas) en EN, ES y CA
│   ├── content/             ★ TODO EL CONTENIDO, en Markdown
│   │   ├── work/            Un proyecto por carpeta: index.md + imágenes
│   │   ├── journal/         Un artículo por carpeta: index.md + imágenes
│   │   ├── issues/          Una edición por archivo (01-seoul.md)
│   │   └── pages/           Textos de Home, About, Contact, Services y Legal
│   ├── content.config.ts    Campos obligatorios de cada tipo de contenido
│   ├── components/          Piezas de la interfaz (cabecera, pie, portada de edición…)
│   ├── layouts/Base.astro   Estructura común de todas las páginas y SEO
│   ├── lib/                 Funciones de apoyo y bloques editoriales de Markdown
│   ├── pages/[...locale]/   Una plantilla por tipo de página, servida en /, /es/ y /ca/
│   └── styles/global.css    Todo el diseño. Colores y tamaños, en la sección 1 (tokens)
├── astro.config.mjs         Configuración de Astro
└── package.json             Dependencias y comandos
```

Lo que editarás normalmente está marcado con ★.

## 2. Comandos

Requiere Node.js 22.23 o superior.

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias (solo la primera vez o tras actualizar) |
| `npm run dev` | Abre la web en `http://localhost:4321` y la recarga al guardar. Muestra también los borradores, marcados como *Draft* |
| `npm run build` | Genera la web final en `dist/`. Los borradores no se incluyen |
| `npm run preview` | Sirve `dist/` en local para revisarla antes de subirla |

Para una vista previa privada con borradores: `SHOW_DRAFTS=true npm run build` (macOS/Linux) o `set SHOW_DRAFTS=true && npm run build` (Windows, Símbolo del sistema).

## 3. Idiomas

| Idioma | Dirección | Archivos de texto |
| --- | --- | --- |
| Inglés (principal) | `/`, `/work/`… | `home.md`, `about.md`, `index.md`… |
| Castellano | `/es/`, `/es/work/`… | `home.es.md`, `about.es.md`, `index.es.md`… |
| Catalán | `/ca/`, `/ca/work/`… | `home.ca.md`, `about.ca.md`, `index.ca.md`… |

- **Interfaz** (menú, botones, etiquetas, categorías, temas, formatos): `src/i18n/ui.ts` y las etiquetas de `src/config/site.ts`.
- **Páginas** (`src/content/pages/`): un archivo completo por idioma (`home.md`, `home.es.md`, `home.ca.md`). Si falta uno, se muestra el inglés.
- **Proyectos y artículos**: `index.md` es el inglés y contiene todos los datos. Para traducir, crea `index.es.md` o `index.ca.md` en la misma carpeta con solo los textos (`title`, `summary` o `dek`, `coverAlt`…) y el cuerpo. Las imágenes, el año, las categorías, etc. se toman de `index.md`. Sin traducción se muestra el texto en inglés con un aviso discreto. Ejemplos: `work/p-00-example-project/index.es.md` y `journal/example-seoul-feature/index.ca.md`.
- **Ediciones del Journal**: `01-seoul.md` + `01-seoul.es.md` / `01-seoul.ca.md` (solo `title`, `subtitle` y la presentación).
- El eslogan *Spaces in motion.* se mantiene en inglés en los tres idiomas (`heroLines` en cada `home.*.md`).
- Cada página indica a Google sus versiones en los otros idiomas (`hreflang`) y el sitemap las incluye.
- Si borras los ejemplos y no queda ninguna traducción de artículos, la compilación muestra un aviso (*collection is empty*): es inofensivo.

## 4. Contenido

### Proyecto (`src/content/work/<carpeta>/index.md`)

Copia `p-00-example-project`, cambia el nombre de la carpeta (será la URL: `/work/<carpeta>/`) y edita la cabecera:

| Campo | Obligatorio | Valores |
| --- | --- | --- |
| `title` | sí | texto |
| `number` | sí | entero; se muestra `P–01`. No lo reutilices |
| `year` | sí | `2026` |
| `categories` | sí | `[residential, commercial, cultural, ephemeral]` (una o varias) |
| `context` | sí | `academic`, `personal`, `competition`, `professional` |
| `summary` | sí | 1–2 frases (listados, Home y Google) |
| `cover` + `coverAlt` | sí | `./cover.jpg` + descripción de la imagen |
| `institution`, `location`, `area`, `status`, `role`, `team` | no | texto; `status`: `concept`, `unbuilt`, `built` |
| `featured` | no | `true` = aparece en la Home (máx. 3) |
| `draft` | no | `true` = no se publica |

La carpeta no puede llamarse como una categoría (`residential`, `cultural`…).

### Artículo (`src/content/journal/<carpeta>/index.md`)

| Campo | Obligatorio | Valores |
| --- | --- | --- |
| `title`, `dek` | sí | título y entradilla |
| `date` | sí | `2027-03-01` |
| `format` | sí | `feature`, `essay`, `space-file`, `visual-essay`, `note` |
| `topics` | sí | `[architecture, interiors, materiality, culture, spatial-exploration]` |
| `cover` + `coverAlt` | sí | imagen + descripción |
| `issue` + `issueOrder` | no | `01-seoul` + posición → se muestra `01.03` |
| `place`, `photoCredit` | no | texto |
| `draft` | no | `true` = no se publica |

### Edición (`src/content/issues/<nn-ciudad>.md`)

`number`, `title`, `nativeTitle` (p. ej. `서울`), `nativeLang` (`ko`, `ja`, `zh`), `subtitle`, `status` (`in-preparation` o `published`), y opcionalmente `date`, `coverImage`, `coverAlt`. El texto bajo la cabecera es la presentación. La edición con el número más alto es la «actual» en la Home y en el Journal.

### Bloques editoriales

Dentro del texto de proyectos y artículos:

```md
:::full                     Imagen a sangre (de borde a borde)
:::wide                     Imagen ancha, con márgenes
:::offset{side="left"}      Imagen desplazada a un lado (left o right)
:::grid{cols="2"}           Pareja o trío de imágenes (cols="3"); añade `uneven` para 2/3 + 1/3
:::drawing{scale="1:100"}   Plano o sección sobre fondo piedra, con escala
:::quote{cite="Autor"}      Cita destacada
:::spacefile{title="…"}     Ficha técnica: lista de «- Clave: valor»
:::materials                Paleta: «- #C9B8A6 Roble: aceitado» o «- ![alt](./foto.jpg) Lino: crudo»
:::process                  Lista numerada de pasos del proceso
:::aside                    Nota breve
:::chapter{n="02"}          Separador de capítulo con número (incluye un ## Título dentro)
```

Cada bloque se cierra con `:::`. En los bloques de imagen, el texto que va debajo de la imagen se convierte en pie de foto numerado (`Fig. 01 — …`). Los dos archivos de ejemplo (`p-00-example-project` y `example-seoul-feature`) usan todos los bloques.

### Imágenes

- Formatos: JPG o PNG. Lado largo recomendado: 2.400–3.000 px. Astro genera versiones WebP en varios tamaños.
- Nombres sin espacios ni acentos: `plan-planta-baja.jpg`.
- Proporciones de portada recomendadas: 3:2, 4:5 o 16:9 (en los listados se recortan a la composición de la página).
- El texto alternativo es obligatorio en portadas; en el cuerpo, escríbelo siempre entre los corchetes: `![Descripción](./foto.jpg)`.

## 5. Configuración (`src/config/site.ts`)

- `url`: tu dominio con `https://` (necesario para SEO, sitemap y RSS).
- `email`, `instagram`, `linkedin`: vacíos (`''`) se ocultan.
- `FEATURES.services`: `true` publica `/services/` y la añade al menú (textos en `src/content/pages/services.md`).
- `FEATURES.journalTopics`: páginas por tema del Journal.

La página legal se publica al quitar `draft: true` de `src/content/pages/legal.md` (rellena antes los datos entre corchetes).

## 6. Diseño

- Colores, tipografía, márgenes y tamaños: variables al principio de `src/styles/global.css`.
- Contraste: el rosa `#B17A7A` solo en texto grande o fondos; para texto pequeño en rosa, `--rose-deep`.
- Tipografía: la pila es `Helvetica Now Display → Helvetica Neue → Helvetica → Inter Tight → Arial`. Inter Tight va incluida (libre, alojada en tu servidor). Si compras la licencia web de Helvetica Now Display, copia los `.woff2` en `public/fonts/` y añade al principio de `global.css`:

```css
@font-face { font-family: 'Helvetica Now Display'; src: url('/fonts/HelveticaNowDisplay-Regular.woff2') format('woff2'); font-weight: 400; font-display: swap; }
@font-face { font-family: 'Helvetica Now Display'; src: url('/fonts/HelveticaNowDisplay-Bold.woff2') format('woff2'); font-weight: 700; font-display: swap; }
```

- El logotipo (AOC Studio, en The Seasons) es un SVG vectorizado a partir del logo original (`src/assets/logo.svg`). Si tienes el archivo vectorial original, sustitúyelo por ese (mismo nombre, con `fill="currentColor"`).
- Movimiento: revelado de imágenes, transiciones entre páginas (navegadores compatibles) y vista previa con el cursor en el índice de Work. Todo se desactiva si el sistema tiene activado «reducir movimiento».

## 7. Publicar

`npm run build` y sube **el contenido** de `dist/` (no la carpeta) a la carpeta pública del servidor (`public_html`, `www`, `htdocs`…), sustituyendo lo anterior.

- **Apache / LiteSpeed**: `dist/.htaccess` ya configura la página 404, compresión y caché. Cuando el SSL esté activo, descomenta el bloque «Force HTTPS».
- **Nginx**: equivalente mínimo:

```nginx
root /var/www/aoc-studio;
error_page 404 /404.html;
location / { try_files $uri $uri/ $uri/index.html =404; }
location /_astro/ { expires 1y; add_header Cache-Control "public, immutable"; }
gzip on; gzip_types text/css application/javascript image/svg+xml application/xml;
```

## 8. Mantenimiento

- Actualizar dependencias (una o dos veces al año): `npm outdated` y `npm update`; después `npm run build` y revisa la web en local.
- Si la compilación falla, el mensaje indica el archivo y el campo (por ejemplo, una categoría mal escrita o una imagen sin texto alternativo).
- Si cambias un plugin de Markdown y no ves el cambio, borra la carpeta `.astro/` y vuelve a compilar.

## 9. Ampliar

- **Otro idioma**: añádelo a `LANGS` y al diccionario de `src/i18n/ui.ts`, a las etiquetas de `src/config/site.ts` y a `TRANSLATIONS` en `src/content.config.ts`.
- **Formulario de contacto** (fase 3): un script PHP en tu servidor o un servicio gratuito; añade entonces el aviso de privacidad.
- **Editar desde el navegador**: subir el proyecto a GitHub y conectar un gestor de contenidos gratuito basado en Git (p. ej. Decap CMS o Pages CMS), o una GitHub Action que compile y suba la web por SFTP en cada cambio.
- **Estadísticas sin cookies**: Umami o GoatCounter, autoalojados.

Dependencias: `astro`, `@astrojs/markdown-remark`, `@astrojs/sitemap`, `@astrojs/rss`, `remark-directive`, `unist-util-visit`, `@fontsource/inter-tight`. Todas gratuitas y de código abierto.
