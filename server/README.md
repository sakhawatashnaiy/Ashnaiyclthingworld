# Ashnaiy Clothing World — Server

Express + MongoDB API for **Ashnaiy Clothing World (ACW)**.

This README is “commented”: it describes the purpose of each env var and endpoint and highlights the common gotchas (ports, CORS, auth).

---

## Tech Stack

- Express
- MongoDB (Mongoose)
- JWT auth
- Role-based access control (RBAC)
- Cloudinary + Multer (image uploads)

---

## Prerequisites

- Node.js (recommended: latest LTS)
- MongoDB connection (local MongoDB or Atlas)
- Optional: Cloudinary account (only needed for image uploads)

---

## Setup

### 1) Install dependencies

```bash
cd server
npm install
```

### 2) Create `.env`

Copy the example file and edit values:

```bash
copy .env.example .env
```

#### Environment variables (explained)

- `PORT`
	- The port the API listens on. Default is `5000`.

- `NODE_ENV`
	- Use `development` locally.

- `JWT_SECRET`
	- Secret used to sign/verify JWT tokens.
	- In production, this must be long + random.

- `MONGODB_URI`
	- MongoDB connection string.
	- If MongoDB is down or misconfigured, the server will still start, but DB-backed routes return `503`.

- `CLIENT_ORIGIN`
	- CORS allow-list.
	- Comma-separated origins (Vite is often `http://localhost:5173`).
	- If empty, CORS is permissive (helpful for local dev).

- Cloudinary (required only for `/api/upload`)
	- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
	- `CLOUDINARY_FOLDER` (optional folder name; default `acw`)

- RBAC (role assignment by email)
	- `OWNER_EMAIL` — this email becomes role `owner`
	- `ADMIN_EMAILS` — comma-separated list for role `admin`
	- `MANAGER_EMAILS` — comma-separated list for role `manager`

- Dev convenience (optional)
	- `ALLOW_DEV_ADMIN=true` (only effective when `NODE_ENV=development`)
	- Enables a special token value of `dev-token` to behave as an admin user.
		This is intentionally a local-only escape hatch.

### 3) Run

```bash
npm run dev
```

API will log something like:

- `API listening on http://localhost:5000`

---

## API Overview

All routes are prefixed with `/api`.

### Health

- `GET /api/health`
	- Returns `{ ok: true, mongo: { readyState, state } }`

### Auth

- `POST /api/auth/register`
	- Body: `{ name, email, password }`
	- Returns: `{ user, token }`

- `POST /api/auth/login`
	- Body: `{ email, password }`
	- Returns: `{ user, token }`

Auth uses Bearer tokens:

- Header: `Authorization: Bearer <token>`

### Products

- `GET /api/products`
	- Optional query: `q` (search title/category), `category`

- `GET /api/products/:id`

- `POST /api/products` (protected: `owner|admin|manager`)
	- Requires an image. You can provide:
		- `imageUrl` (+ optional `imagePublicId`), or
		- `images: [{ url, publicId }]`

- `PUT /api/products/:id` (protected: `owner|admin|manager`)

- `DELETE /api/products/:id` (protected: `owner|admin|manager`)

### Orders

- `GET /api/orders` (protected)
	- Customers: returns only their own orders
	- Admin roles: can also filter by `?email=customer@example.com`

- `POST /api/orders` (protected)
	- Body: `{ user?, shipping, payment, items, total }`

- `PATCH /api/orders/:id` (protected; admin roles only)
	- Body: `{ status?, paymentStatus? }`

### Uploads (Cloudinary)

- `POST /api/upload` (protected: `owner|admin|manager`)
	- `multipart/form-data`
	- File field name must be: `image`
	- Returns: `{ url, publicId }`

### Contact

- `POST /api/contact` (public)
	- Creates a contact message record

### Users (admin)

- `GET /api/users` (protected: `owner|admin|manager`)
- `PATCH /api/users/:id/role` (protected: `owner|admin`)

---

## Common Issues

### Client can’t reach the server (proxy 502)

The Vite client proxies `/api` to a configured target.

If your client `.env` uses `VITE_API_PROXY_TARGET=http://localhost:5001` but your server is running on `5000`, you’ll see failures.

Fix either:
- Change client `VITE_API_PROXY_TARGET` to `http://localhost:5000`, or
- Change server `PORT=5001`

### CORS blocked

Add your Vite dev URL to `CLIENT_ORIGIN`, for example:

```env
CLIENT_ORIGIN=http://localhost:5173
```

### DB routes return 503

MongoDB is not connected.

Fix:
- Verify `MONGODB_URI`
- Ensure MongoDB is running / Atlas IP allow-list is correct

