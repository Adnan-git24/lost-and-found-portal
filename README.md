# Lost & Found Portal – full stack

```
backend/    Spring Boot 3 + MySQL REST API (your original project, with fixes)
frontend/   React (Vite) app, one file per page
```

## 1. Backend (port 8080)

1. Start MySQL and create the database:  `CREATE DATABASE lostfound;`
2. Check `backend/src/main/resources/application.properties` (MySQL username / password).
3. Run:
   ```bash
   cd backend
  ./mvnw spring-boot:run "-Dspring-boot.run.profiles=dev"        # Windows: mvnw.cmd spring-boot:run
   ```
   Tables are created automatically (`ddl-auto=update`).

## 2. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 (Node 18+).

## 3. First admin

Register in the app, then in MySQL:
```sql
UPDATE user SET role = 'ADMIN' WHERE email = 'your@email.com';
```
Sign out and sign in again – you land on `/admin`.

## Backend changes made

- `LostItem.setItemName` now assigns the field (lost items were saved with no name).
- `SecurityConfig` enables CORS for the Vite dev server (fixes 403 "Invalid CORS request").
- `AuthController` and `GET /admin/users` no longer return passwords.

## Still to improve (not changed)

- Passwords are stored and compared as plain text; use BCrypt.
- Admin endpoints trust the `X-ROLE` header; use JWT or sessions.
- Items and claims are not linked to a user.
