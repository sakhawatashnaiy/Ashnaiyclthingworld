# Ashnaiy Clothing World — Client

React + Vite frontend for **Ashnaiy Clothing World (ACW)**.

This README is intentionally “commented”: it explains *why* each step exists and what to change when something doesn’t match your machine.

---

## Tech Stack

- React (Vite)
- Redux Toolkit + RTK Query (API calls live in `src/app/api/apiSlice.js`)
- React Router
- TailwindCSS
- Framer Motion

---

## Prerequisites

- Node.js (recommended: latest LTS)
- The API server running from the `server/` folder (see `server/README.md`)

---

## Quick Start (Local Development)

### 1) Install dependencies

```bash
cd Client
npm install
```

### 2) Configure environment variables

Copy the example file:

```bash
copy .env.example .env
```

Now open `.env` and choose **one** of these options:

#### Option A (recommended): Use Vite proxy

- Keep `VITE_API_URL` **unset**
- Set `VITE_API_PROXY_TARGET` to your server base URL (no `/api`)

Example:

```env
VITE_API_PROXY_TARGET=http://localhost:5000
```

Why this is recommended:
- Your client will call `/api/...`
- Vite forwards `/api` to your server automatically (see `vite.config.js`)
- Avoids CORS issues during development

Important note about ports:
- The server defaults to `PORT=5000` (see `server/.env.example`).
- Your current client example uses `http://localhost:5001`.
	If you keep the server on 5000, update `VITE_API_PROXY_TARGET` accordingly.

#### Option B: Call the server directly (no proxy)

Set a full API base URL (must include `/api`):

```env
VITE_API_URL=http://localhost:5000/api
```

Why you might use this:
- When running the client and API on different hosts
- When previewing a deployed API

### 3) Start the dev server

```bash
npm run dev
```

Vite will print the URL (usually `http://localhost:5173`).

---

## App Routes (high level)

- Public pages: `/`, `/shop`, `/product/:id`, `/about`, `/services`, `/gallery`, `/contact`
- Auth pages: `/login`, `/register`
- Customer protected pages: `/checkout`, `/orders`
- Admin pages: `/admin/login`, `/admin/dashboard`, `/admin/products`, `/admin/add/product`, `/admin/delete-product`

---

## Auth / Admin (Development Notes)

The client uses a JWT token (Bearer token) for authenticated API requests via RTK Query.

In `.env.example` you’ll see:

- `VITE_ALLOW_DEV_ADMIN=true`

This is a **development convenience** used by the UI to keep admin flows usable during local setup.
For real admin access, configure admin emails on the server side (see `server/.env.example`).

---

## Scripts

From `Client/`:

- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

---

## Troubleshooting

### “API proxy error” / 502 in the browser

This usually means the client is proxying `/api` to a target that isn’t running.

Fix:
- Start the server from `server/` (`npm run dev`)
- Or change `VITE_API_PROXY_TARGET` to match the server’s port

### CORS blocked

If you are using **Option B** (direct API calls), the server must allow your client origin.
Set `CLIENT_ORIGIN` in `server/.env` to include your Vite dev URL (usually `http://localhost:5173`).
