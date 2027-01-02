# BRIDGE TRANSLATOR

BRIDGE TRANSLATOR es una aplicación web progresiva (PWA) de YOUR BRIDGE HOME para traducir texto y apoyar conversaciones en español, inglés, ruso y portugués de Brasil (ES/EN/RU/PT-BR).

## Funciones disponibles

- Traducción online mediante servicios externos; la disponibilidad, calidad y límites dependen de esos proveedores.
- Modo offline cuando el navegador y los paquetes de idioma instalados lo permiten.
- Entrada por voz y lectura de traducciones en voz alta, según las capacidades del navegador y del dispositivo.
- Modo conversación/intérprete de voz, sujeto al soporte de reconocimiento de voz del navegador.
- Reconocimiento de texto en imágenes (OCR) con Tesseract.js; requiere descargar el motor y los datos de idioma.
- Historial, borradores, favoritos y glosario guardados localmente en el almacenamiento del navegador.
- Herramientas de pronunciación, limpieza, comparación, resumen e importación/exportación de texto.
- Panel de estadísticas de administración y formulario privado de valoración.

## Privacidad y datos

- El texto que el usuario traduce y su historial de conversaciones se guardan localmente en el navegador del dispositivo; el flujo de traducción no envía ese historial a Supabase.
- Las estadísticas opcionales solo se registran si el visitante acepta el consentimiento. Se envían eventos y códigos de idioma, no el texto original ni la traducción.
- Las opiniones enviadas voluntariamente mediante el formulario se almacenan en la tabla `app_feedback` de Supabase; no deben incluir información personal ni textos privados de traducción.
- El panel de estadísticas requiere iniciar sesión con una cuenta autorizada. La autorización efectiva se comprueba mediante funciones de Supabase.
- Para eliminar el historial, favoritos y borradores de un dispositivo, utiliza las opciones de limpieza de la propia aplicación o borra los datos del sitio en el navegador.

## Servicios externos y límites

La traducción online utiliza varios motores externos (incluidos Google, MyMemory y Apertium para determinados pares de idiomas). No se garantiza disponibilidad permanente ni capacidad ilimitada. El OCR utiliza Tesseract.js y los datos de idioma se descargan cuando se necesitan. La corrección de texto puede depender de LanguageTool. El modo offline depende de la implementación Translator del navegador y de los paquetes disponibles.

## Publicación

El workflow de GitHub Actions publica la rama `main` en GitHub Pages. La dirección pública es:

https://daynelcc-cell.github.io/-BRIDGE-TRANSLATOR/

No se debe afirmar que la aplicación funciona sin conexión en todos los navegadores ni que los servicios externos son ilimitados.
