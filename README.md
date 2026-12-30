# Birthday Club — prototipo inicial

## Cómo abrirlo
1. Descargá y descomprimí `birthday-club.zip`.
2. Abrí la carpeta `birthday_club`.
3. Hacé doble clic en `index.html` (o abrilo con Live Server en Visual Studio Code).
4. Código de acceso de demostración: `AMIGAS5`.

## Archivos
- `index.html`: estructura de las pantallas.
- `styles.css`: diseño adaptable para celular y computadora.
- `app.js`: navegación y funciones de demostración.

## Importante: qué funciona en esta primera versión
- Entrada con código compartido de demostración.
- Cinco perfiles editables.
- Calendario que muestra las fechas cargadas.
- Wishlist con enlaces.
- Galería de fotos.
- Cartas públicas y privadas (solo como etiquetas visuales).
- Ideas de planes.

Los datos se guardan en `localStorage`, es decir, en el navegador y dispositivo donde se usa esta demo. No se sincronizan entre las cinco amigas. El código compartido tampoco protege datos ni separa permisos de edición.

## Para convertirla en una web compartida real
Hay que conectar un backend como Firebase o Supabase:
- autenticación individual para identificar a cada amiga;
- base de datos para perfiles, deseos, cartas y planes;
- almacenamiento de fotos;
- reglas de permisos para que cada amiga edite solo su perfil;
- lógica de modo sorpresa para ocultar reservas a la cumpleañera.

No publiquen información personal ni fotos privadas en esta demo. Antes de subirla a internet, hay que implementar esos controles del lado del servidor.
