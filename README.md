# Lentillas

PWA personal, estática y sin dependencias de ejecución. Registro de estrenos, cuenta del par actual, fecha de recambio al mes natural y estadísticas de ciclos completados. No requiere servidor, cuenta ni base de datos.

## Publicar en GitHub Pages

En **Settings → Pages → Build and deployment**, elegir **Deploy from a branch**, rama **main**, carpeta **/ (root)** y guardar. URL prevista: https://hugogilt.github.io/lentillas/

## Instalar

En iPhone, abrir la URL en Safari → Compartir → Añadir a pantalla de inicio. En Android, menú del navegador → Instalar aplicación. Abrir una vez con conexión para cargar la caché; después funciona sin internet.

## Datos y cálculos

- `localStorage`, clave `lentillas.v1`, esquema `{version: 1, starts: ['AAAA-MM-DD']}`. Los datos se quedan en el navegador; GitHub aloja solo el código. Sin analítica ni peticiones a servicios externos desde la aplicación.
- Un registro representa un par nuevo y cierra el anterior. Se permite añadir fechas antiguas, editar y borrar; todos los ciclos se recalculan.
- Días naturales desde la fecha de estreno: el mismo día cuenta como 0. Se comparan fechas en UTC para que los cambios de hora no distorsionen la duración; “hoy” se obtiene del calendario local del dispositivo.
- Un mes natural: del 31 de enero al último día de febrero. Llegada la fecha, se indica que toca cambiar; el día siguiente es el primer día de exceso.
- Media, mediana, máximo, mínimo, porcentaje de cambios a tiempo y exceso acumulado excluyen el par actual. Los intervalos entre estrenos representan tiempo desde la apertura, no días efectivos de utilización.
- Copias JSON exportables e importables desde Ajustes. Importar combina fechas sin duplicados. Borrar datos del navegador o desinstalar puede perder el historial. Safari y la instalación pueden tener almacenamiento diferente: usar siempre la misma instalación.
- No hay notificaciones en segundo plano: el estado se muestra al abrir la aplicación.

## Desarrollo y comprobación

Servir con `python3 -m http.server 8000` desde esta carpeta. Ejecutar `node --test tests/core.test.mjs`. No requiere compilación. Al modificar la lista de recursos, incrementar la versión de caché de `sw.js`.

La referencia mensual es un recordatorio personal; no determina la seguridad de uso ni sustituye la pauta del fabricante o del profesional.
