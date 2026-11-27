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

No subas archivos `.env`, `node_modules/` ni archivos generados al repositorio.
