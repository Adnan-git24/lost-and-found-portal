# Lost & Found Portal – React frontend

React (Vite) frontend for the Spring Boot **Lost-Found** backend. Every page is its own file.

## Run it

```bash
# 1. start the Spring Boot backend (port 8080) with MySQL running
# 2. in this folder:
npm install
npm run dev        # http://localhost:5173
```

Requests go to `/api/*`, which Vite forwards to `http://localhost:8080` (see `vite.config.js`),
so no CORS setup is needed. If you host the frontend separately, set `VITE_API_URL`
(see `.env.example`) and allow that origin with `@CrossOrigin` on the backend.

## Pages

| Route | File | Who |
| --- | --- | --- |
| `/` | `pages/Landing.jsx` | everyone |
| `/login`, `/register` | `pages/Login.jsx`, `pages/Register.jsx` | everyone |
| `/dashboard` | `pages/Dashboard.jsx` | signed-in users |
| `/lost`, `/lost/new` | `pages/LostItems.jsx`, `pages/ReportLost.jsx` | signed-in users |
| `/found`, `/found/new` | `pages/FoundItems.jsx`, `pages/ReportFound.jsx` | signed-in users |
| `/matches` | `pages/Matches.jsx` | signed-in users |
| `/claims`, `/claims/new` | `pages/Claims.jsx`, `pages/ClaimForm.jsx` | signed-in users |
| `/admin` | `pages/admin/AdminOverview.jsx` | admins |
| `/admin/claims` | `pages/admin/AdminClaims.jsx` | admins |
| `/admin/lost`, `/admin/found` | `pages/admin/AdminLost.jsx`, `AdminFound.jsx` | admins |
| `/admin/users` | `pages/admin/AdminUsers.jsx` | admins |

## Structure

```
src/
  api/          client.js (fetch wrapper), services.js (one function per endpoint), session.js
  context/      AuthContext, ToastContext
  hooks/        useFetch
  components/   shared UI (AppShell, ItemCard, ClaimCard, DataTable, forms, dialogs…)
  pages/        one file per page (admin pages in pages/admin)
  styles/       base (tokens, buttons, forms), layout, components, pages
```

## Making an admin

The register endpoint always creates `USER` accounts. Promote one in MySQL, then sign in normally:

```sql
UPDATE user SET role = 'ADMIN' WHERE email = 'you@example.com';
```

## Backend issues worth fixing

1. `LostItem.setItemName` reads `itemName = itemName;` – it never assigns the field, so lost items are saved
   without a name (and `/match/{id}` searches with `null`). Change it to `this.itemName = itemName;`.
2. `POST /auth/login` returns the whole `User`, including the stored password. This frontend drops it
   before saving the session, but the API should not send it.
3. Admin endpoints trust the `X-ROLE` header, which anyone can send. Real protection needs server-side auth (JWT / sessions).
4. Items and claims have no owner, so "Claims" lists every claim, not only the current user's.
