# API de autenticacion

El proyecto está organizado en dos aplicaciones independientes:

- `backend/`: API de Node.js y Express.
- `frontend/`: aplicación web React.

## Backend

```bash
cd backend
npm install
cp -n .env.example .env
npm run dev
```

Configura `MONGODB_URI` y `JWT_SECRET` en `backend/.env` antes de iniciar la API.
El servidor usa el puerto `3000` por defecto.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Los comandos de compilación y lint están disponibles como `npm run build` y
`npm run lint` desde `frontend/`.

## Publicación en GitHub Pages

El frontend se publica automáticamente al enviar cambios a `main`. GitHub
Actions compila la aplicación y usa la variable de repositorio `API_BASE_URL`
para conectarla con el backend. Configúrala en **Settings → Secrets and
variables → Actions → Variables** con la URL pública terminada en `/api`
(por ejemplo, `https://tu-api.onrender.com/api`).

## Desplegar el backend en Render

1. Crea un clúster y un usuario de base de datos en MongoDB Atlas. En **Network
   Access**, permite las conexiones salientes de Render. En el plan gratuito,
   Render usa direcciones dinámicas; para una demo puedes permitir `0.0.0.0/0`
   y proteger la base con un usuario y contraseña fuertes. En producción,
   restringe el acceso a IPs estáticas.
2. En Render, crea un **Blueprint** y conecta este repositorio. Render usará
   `render.yaml` y pedirá el valor secreto de `MONGODB_URI`; el `JWT_SECRET` se
   genera automáticamente.
3. Cuando Render termine, copia la URL pública del servicio, añade
   `/api` y guárdala en GitHub como la variable `API_BASE_URL` indicada arriba.
4. Vuelve a ejecutar el workflow **Deploy frontend to GitHub Pages** desde la
   pestaña **Actions** para que el frontend incorpore esa URL.

No pegues valores de `MONGODB_URI` o secretos en el repositorio ni en el chat.

No subas archivos `.env`, `node_modules/` ni archivos generados al repositorio.
