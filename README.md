# Mini SIEM

Web application to record suspicious security events and track alerts until resolved.

## How to run the frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## How to run the backend

1. Copy `.env.example` to `.env` at the repository root (optional; defaults to `PORT=5000`).
2. Install dependencies and start the server:

```bash
cd backend
npm install
npm start
```

- Health check: `http://localhost:5000/api/health`
- Swagger UI: `http://localhost:5000/swagger`
