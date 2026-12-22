# Chat IA

App de chat con IA, instalable como PWA. La página va en GitHub Pages y un Cloudflare Worker guarda tu clave de API de Gemini.

## 1. Consigue una clave de API gratis
Créala en https://aistudio.google.com/apikey (plan gratuito de Gemini, con límites). No la pongas nunca en `index.html`.

## 2. Crea el Worker (gratis)
1. Entra en https://dash.cloudflare.com > Workers & Pages > Create > Worker.
2. Pega el contenido de `worker/worker.js` y despliega.
3. En Settings > Variables and Secrets agrega:
   - `GEMINI_API_KEY` (tipo Secret): tu clave.
   - `ALLOWED_ORIGIN` (tipo Text): `https://TU-USUARIO.github.io` (sin barra final ni ruta).
4. Copia la URL del Worker (termina en `.workers.dev`).

## 3. Conecta la página
En `index.html`, cambia el valor de `WORKER_URL` por la URL de tu Worker.

## 4. Sube a GitHub Pages
1. Crea un repositorio y sube estos archivos (todo menos la carpeta `worker`, si prefieres).
2. En Settings > Pages, elige la rama `main` y la carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## 5. Instálala
- iPhone: Safari > Compartir > Añadir a pantalla de inicio.
- Android/PC: menú del navegador > Instalar app.

Nota: el historial se guarda en el navegador de cada dispositivo.
