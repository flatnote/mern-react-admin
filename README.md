# MERN Admin Dashboard

The client uses React and Vite. The Express server connects to MongoDB and serves the production client.

## Local development

Use Node.js 22.12 or newer.

1. Run `npm ci --prefix client` and `npm ci --prefix server`.
2. Set `MONGO_URL` in `server/.env`. The server defaults to port 9000.
3. Run `npm run dev --prefix server` and `npm run dev --prefix client` in separate terminals.

The development client defaults to `http://localhost:9000/`. Set `VITE_API_BASE_URL` in `client/.env.local` to override it.

## Production

Configure a Node hosting service with the repository root as its working directory.

- Install command: `npm install`
- Build command: `npm run build`
- Start command: `npm start`
- Environment variables: `MONGO_URL` and the hosting provider's `PORT` if required.

The production client calls the same origin by default. For a separate API host, set `VITE_API_BASE_URL` to its URL at build time. The server exposes `/health` after connecting to MongoDB.
