# Veintiocho · Deploy y Setup

App web de práctica diaria de gratitud (28 días) con backend en Google Sheets.

## Archivos

- `index.html` — la app completa (un solo archivo, sin dependencias)
- `apps-script.js` — backend que pegás en Google Apps Script de tu Sheet
- `vercel.json` — config de Vercel
- `package.json` — metadata mínima

---

## Paso 1 · Conectar Google Sheets (backend)

1. Abrí o creá un Google Sheet. Cualquier Sheet sirve — la app crea sus propias pestañas (`entries`, `pings`) sin tocar lo demás.
2. Menú **Extensiones → Apps Script**.
3. Borrá el código que viene y pegá el contenido completo de `apps-script.js`.
4. Guardá (Ctrl+S). Nombre del proyecto: "Veintiocho sync".
5. Click en **Deploy → New deployment**.
   - Type: **Web app**
   - Description: "Veintiocho v1"
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**. Autorizá los permisos (Google va a pedir login).
7. Copiá la URL que termina en `/exec`.

Guardá esa URL — la vas a pegar en Ajustes de la app.

---

## Paso 2 · Desplegar la app web en Vercel

Tenés 3 opciones, de más rápida a más portable:

### Opción A · CLI (PC/Mac con Node, 1 minuto)

```bash
cd veintiocho-app
npx vercel deploy --prod
```

En la primera corrida te pide login (te abre el browser una vez). Después del deploy te imprime la URL pública.

### Opción B · GitHub + Vercel (funciona desde iPad)

1. Andá a [github.com/new](https://github.com/new), creá un repo nuevo (público o privado, no importa).
2. Subí los 4 archivos de esta carpeta (con drag-and-drop en la interfaz de GitHub).
3. Andá a [vercel.com/new](https://vercel.com/new) y elegí ese repo.
4. Click **Deploy**. Vercel detecta el `vercel.json` y publica.
5. Te da una URL tipo `tu-app.vercel.app`.

### Opción C · Drag and drop (más rápido si tenés navegador desktop)

1. Andá a [vercel.com/new](https://vercel.com/new).
2. Buscá la opción "Deploy without a Git Repository" o usá la CLI con `vercel --prod`.
3. Subí la carpeta.

---

## Paso 3 · Conectar la app al Sheet

1. Abrí la app deployada (la URL de Vercel).
2. Onboarding inicial (nombre + objetivos).
3. Ir a **Ajustes** (sidebar izquierda, abajo).
4. En la sección "Sincronización con Google Sheets", pegá la URL del `/exec` que copiaste del Apps Script.
5. Click **Guardar endpoint** y después **Probar conexión**.
6. Si responde "OK Conexión", está funcionando.

Desde ese momento, cada vez que completes un día en cualquier dispositivo, se escribe una fila en tu Sheet.

---

## Multidispositivo (iPad / PC / móvil)

La app vive en Vercel — abrila desde cualquier dispositivo con la misma URL. Para que tengas los mismos datos en todos:

- Configurá el mismo endpoint de Sheet en cada dispositivo (lo guarda en localStorage del navegador).
- Usá el mismo nombre de usuario en Ajustes (el Sheet filtra por nombre).
- Para sincronizar todo el historial: tocá **"Sincronizar todo"** una vez por dispositivo.

Limitación actual: el sync escribe pero no lee. Si querés que un dispositivo nuevo descargue tu historial, exportá el JSON desde Ajustes del dispositivo original y lo cargás manual. Próxima iteración: pull automático desde el Sheet al abrir.

---

## Cambios o redeploy

Cualquier cambio en `index.html` → si usaste GitHub, hacé push y Vercel redeploy automático. Si usaste CLI: `vercel deploy --prod` otra vez.

## Soporte

- Si el botón "Probar conexión" falla, revisá que el Apps Script esté deployado con permiso "Anyone" y que copiaste la URL `/exec` completa.
- Si la app no carga en Vercel: revisá los build logs en el dashboard. Como no hay build step, el error suele ser un archivo faltante.
