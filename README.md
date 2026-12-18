# BRIDGE TRANSLATOR

Una herramienta de YOUR BRIDGE HOME.

## Primera versión
- Aplicación web estática y PWA, sin cuentas ni base de datos.
- Interfaz en español, inglés y ruso.
- Traducción de texto, dictado por voz y lectura en voz alta.
- Instalable desde navegadores compatibles.
- Enlace visible a YOUR BRIDGE HOME.

## Publicación
El workflow de GitHub Actions publica el contenido de la rama `main` en GitHub Pages. En el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como origen si aún no está configurado.

## Motor de traducción y límites
La primera versión utiliza MyMemory como servicio externo gratuito. Este servicio tiene límites de uso y disponibilidad que no controla este proyecto; no es ilimitado ni se garantiza capacidad para un uso comercial amplio. No se utilizan claves privadas ni Supabase. Para ofrecer un servicio público estable a muchos clientes habrá que integrar un proveedor con condiciones y capacidad adecuadas o alojar un motor propio.

## Funciones pendientes
OCR/cámara, traducción de documentos, historial y favoritos, modo intérprete continuo bidireccional y un motor de traducción robusto. La pronunciación depende de las voces instaladas en el dispositivo y el dictado depende del soporte del navegador.
