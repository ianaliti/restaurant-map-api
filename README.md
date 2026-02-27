# restaurant-map-api

Express API for the Restaurant Map app.

## Requirements

- Node.js 18+ recommended

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables

- `PORT` (optional, default: 3000)
- `AUTH0_ISSUER_BASE_URL` (required): e.g. `https://YOUR_DOMAIN/`
- `AUTH0_AUDIENCE` (required): your API identifier (audience)

## Endpoints

- `GET /health` (public)
- `GET /api/public` (public)
- `GET /api/private` (requires `Authorization: Bearer <token>`)

