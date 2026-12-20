# VotaFMS (versión limpia)

Votar batallas, clasificaciones por liga/temporada, tablas conjuntas (Todos / Amigos / Salón) y panel de admin.

## Abrir
    cd votafms && python3 -m http.server 8000   # y abre http://localhost:8000
(también funciona abriendo index.html directamente).

## Datos
Todo vive en localStorage del navegador (`firebase-local.js` imita Firestore + Auth).
- El **primer usuario** que se registra es admin.
- Exportar/importar copia de seguridad desde la consola: `vfmsExport()` / `vfmsImport()`.
- Los amigos solo se ven entre cuentas del mismo navegador. Para ranking real entre personas hay que sustituir `firebase-local.js` por Firebase propio (`initFB` en `js/app.js`).

## Necesita internet
Fuente Anton, importador OCR (Tesseract por CDN).

## Tests (Playwright)
`node tests/e2e.js`, `node tests/e2e2.js` (el paso "ajustes" de e2e.js tiene un bug conocido del test, no de la app).
