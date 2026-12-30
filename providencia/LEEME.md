# Providencia Baby & Kids

Ventas, stock, movimientos y reportes. App web instalable con Firebase (Auth y Firestore).

- `config.js`: datos del proyecto de Firebase. Con `null` abre solo con datos de ejemplo.
- `herramientas/firestore.rules`: reglas de acceso. Van pegadas en la consola de Firebase, con el UID real en lugar del de muestra.
- `herramientas/construir.py`: correrlo después de cualquier cambio, para que los equipos se actualicen.
- `firebase.js`: SDK de Firebase 13.5.1 empaquetado desde `herramientas/firebase-src.js` con
  `npx esbuild firebase-src.js --bundle --minify --format=esm --target=safari16 --outfile=../firebase.js`.
- `leer-excel.js`: lector de .xlsx (read-excel-file 9.3.33) empaquetado igual, desde `herramientas/leer-src.js`.
