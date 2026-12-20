# VotaFMS (versión limpia)

Votar batallas, clasificaciones por liga/temporada, tablas conjuntas (Todos / Amigos / Salón) y panel de admin.

## Abrir
    cd votafms && python3 -m http.server 8000   # y abre http://localhost:8000
(también funciona abriendo index.html directamente).

## Backend
Por defecto usa **Supabase** (`js/supabase-config.js`, esquema en `supabase/schema.sql`). Si dejas `url`/`key` vacías vuelve al modo local (localStorage).
- El **primer usuario** registrado queda como admin (lo hace un trigger en la base de datos).
- La clave `sb_publishable_...` es pública; la seguridad la ponen las políticas RLS. Nunca pongas la `service_role` en el código.
- En Supabase → Authentication → Providers → Email puedes desactivar *Confirm email* para que el registro entre directo.
- En Authentication → URL Configuration pon tu URL de GitHub Pages como *Site URL*.
- Los cambios de otros usuarios aparecen por sondeo cada ~5 s.

## Datos (solo modo local)
Todo vive en localStorage del navegador (`firebase-local.js` imita Firestore + Auth).
- El **primer usuario** que se registra es admin.
- Exportar/importar copia de seguridad desde la consola: `vfmsExport()` / `vfmsImport()`.
- Los amigos solo se ven entre cuentas del mismo navegador. Para ranking real entre personas hay que sustituir `firebase-local.js` por Firebase propio (`initFB` en `js/app.js`).

## Necesita internet
Fuente Anton, importador OCR (Tesseract por CDN).

## Tests (Playwright)
`node tests/e2e.js`, `node tests/e2e2.js` (el paso "ajustes" de e2e.js tiene un bug conocido del test, no de la app).
