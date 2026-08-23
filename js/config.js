/**
 * CONFIGURACIÓN DEL SITIO — Instituto Pucará
 * ------------------------------------------
 * Este es el único archivo que hace falta tocar para conectar la sección
 * de Novedades a una Google Sheet editable por los directivos.
 * Instrucciones completas en README.md, sección "Cómo cargar novedades".
 */
window.SITE_CONFIG = {
  // Pegar acá la URL de "Publicar en la web" (formato CSV) de la Google Sheet
  // de novedades. Mientras esté vacío, el sitio muestra los datos de ejemplo
  // en data/novedades-ejemplo.json para que puedas ver cómo queda.
  NOVEDADES_SHEET_CSV_URL: "",

  // Datos de contacto (se usan en el pie de página y en la página de Contacto)
  NOMBRE: "Instituto Pucará",
  DIRECCION: "R. Gutiérrez esq. Puccini, Cruce Castelar, Trujuí, Moreno, Buenos Aires",
  TELEFONO: "0237 481-9473",
  EMAIL: "info@institutopucara.edu.ar", // [COMPLETAR] reemplazar por el mail real del instituto
  INSTAGRAM_URL: "https://www.instagram.com/institutopucara",
  INSTAGRAM_HANDLE: "@institutopucara"
};
