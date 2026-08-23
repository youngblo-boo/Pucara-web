# Sitio web — Instituto Pucará

Sitio institucional de 4 páginas (Inicio, Historia, Novedades, Contacto) hecho en
HTML/CSS/JS puro. No necesita instalar nada ni tener conocimientos de
programación para editarlo ni para publicarlo.

```
pucara-web/
├── index.html          → Inicio
├── historia.html        → Historia
├── novedades.html        → Novedades
├── contacto.html         → Contacto e inscripciones
├── css/style.css         → Todos los estilos visuales
├── js/config.js          → ÚNICO archivo a editar para conectar Novedades
├── js/main.js             → Menú móvil, etc.
├── js/novedades.js         → Lógica de carga de novedades
└── data/novedades-ejemplo.json → Datos de muestra (se usan hasta conectar la planilla)
```

## 1. Qué falta completar

Busqué información pública real sobre el Instituto Pucará de Trujuí (dirección,
teléfono, nivel, orientación, número de DIPREGEP) y la usé en el sitio. Lo que
**no** pude confirmar quedó marcado con `[COMPLETAR]` directamente en el texto,
o como contenido de ejemplo para que la Dirección lo reemplace:

- **Email institucional real** (usé uno de ejemplo: `info@institutopucara.edu.ar`).
- **Historia** (`historia.html`): año de fundación, fundadores e hitos — hoy
  tiene una estructura lista con placeholders.
- **Misión, visión y valores** (`historia.html`).
- **Cita de la Dirección** en la página de Inicio.
- **Horario exacto de Secretaría** (`contacto.html`).
- **Fotos reales** del instituto (hoy no hay ninguna cargada; se puede agregar
  en cada `<img>` o en las novedades).

Para editar cualquier texto: abrí el archivo `.html` correspondiente con
cualquier editor de texto (o Word/Bloc de notas) y modificá el texto entre
etiquetas, sin tocar lo que está entre `< >`.

## 2. Cómo cargar Novedades (sin programar)

La sección de Novedades lee los datos de una **Google Sheet** publicada como
CSV. Cualquier directivo o docente con acceso a esa planilla puede publicar un
aviso agregando una fila — no requiere entrar al código ni volver a publicar el
sitio.

### Paso a paso (se hace una sola vez)

1. Crear una Google Sheet nueva y nombrarla, por ejemplo, "Novedades Instituto
   Pucará".
2. En la primera fila, cargar exactamente estos encabezados (en este orden):

   | fecha | titulo | categoria | texto | imagen | destacado |
   |---|---|---|---|---|---|

   - **fecha**: formato `AAAA-MM-DD`, por ejemplo `2026-08-23`.
   - **titulo**: título corto de la novedad.
   - **categoria**: `Evento`, `Aviso` o `Institucional`.
   - **texto**: 1 a 3 oraciones con el contenido.
   - **imagen**: opcional. Un enlace directo a una imagen (por ejemplo, subida
     a Google Drive con acceso "cualquiera con el enlace" y usando un
     conversor de enlace de Drive a imagen directa, o alojada en Imgur).
   - **destacado**: opcional, `si` para la novedad que quieran mostrar más
     grande arriba de todo.

3. Ir a **Archivo → Compartir → Publicar en la web**.
4. Elegir la hoja correspondiente y el formato **Valores separados por comas
   (.csv)**, y presionar **Publicar**.
5. Copiar la URL que genera Google (empieza con
   `https://docs.google.com/spreadsheets/d/e/...` y termina en `output=csv`).
6. Pegar esa URL en `js/config.js`, en la línea:

   ```js
   NOVEDADES_SHEET_CSV_URL: "PEGAR_ACÁ_LA_URL",
   ```

7. Guardar el archivo y volver a publicar el sitio (ver sección 4).

De ahí en adelante, **cualquier fila nueva que se agregue a la planilla
aparece automáticamente en el sitio**, sin volver a tocar nada. Compartí la
planilla (no el archivo `config.js`) con quienes vayan a cargar novedades:
directivos, preceptores, o quien la escuela decida.

Mientras `NOVEDADES_SHEET_CSV_URL` esté vacío, el sitio muestra los datos de
ejemplo de `data/novedades-ejemplo.json`, así que siempre hay algo para ver.

## 3. Formulario de contacto

El formulario de `contacto.html` usa un servicio gratuito llamado
[formsubmit.co](https://formsubmit.co), que reenvía por mail lo que alguien
completa en el formulario, sin necesidad de servidor propio.

1. Reemplazar `info@institutopucara.edu.ar` por el mail real del instituto en
   la línea `action="https://formsubmit.co/..."` de `contacto.html` (y en el
   resto del sitio donde aparece ese mail de ejemplo).
2. La primera vez que alguien envíe el formulario, formsubmit.co manda un mail
   de confirmación a esa casilla — hay que hacer clic en el enlace de
   confirmación una única vez para activarlo.

Si en el futuro prefieren no depender de un servicio externo, cualquier
desarrollador puede reemplazar esto por un backend propio sin cambiar el
diseño del formulario.

## 4. Cómo publicar el sitio (hosting)

Es un sitio estático: no necesita servidor con base de datos. Opciones
gratuitas y simples:

- **Netlify** o **Vercel**: arrastrar la carpeta `pucara-web` a
  netlify.com/drop, o conectar un repositorio de GitHub para que se
  actualice solo.
- **GitHub Pages**: subir la carpeta a un repositorio de GitHub y activar
  Pages en la configuración del repositorio.
- **Hosting tradicional** (cPanel, etc.): subir todo el contenido de
  `pucara-web` por FTP a la carpeta pública (`public_html`).

En cualquiera de los casos, para actualizar texto o diseño alcanza con volver
a subir los archivos modificados.

## 5. Identidad visual (para quien siga editando el diseño)

- **Paleta**: verde-negro `#1C2620` (tapa de cuaderno), piedra cálida
  `#EFE9D8` (fondo), bronce `#B8862F` (acento/sello) y verde `#2B5D53`
  (Ciencias Naturales).
- **Tipografías**: [Fraunces](https://fonts.google.com/specimen/Fraunces)
  para títulos, [Public Sans](https://fonts.google.com/specimen/Public+Sans)
  para texto, [Space Mono](https://fonts.google.com/specimen/Space+Mono)
  para etiquetas/fechas (se cargan desde Google Fonts).
- **Motivo distintivo**: el patrón de "terrazas" (líneas escalonadas) que
  aparece como divisor entre secciones y en el borde superior de las
  tarjetas. Reinterpreta el nombre "Pucará" como metáfora de la educación:
  un recorrido que se construye escalón a escalón. Está definido como SVG
  directamente en el HTML (buscar `class="terraces"`), así que se puede
  reutilizar copiando ese bloque.

Todos los estilos están centralizados en `css/style.css` con variables CSS al
principio del archivo (`:root { ... }`), para poder cambiar colores o
tipografías desde un solo lugar.
