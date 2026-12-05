# FE SEKTY — Unified Authentication

This project combines Sign In, Sign Up, and the complete Forgot Password flow in one Vite + React app.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`).

### Demo mode (default in development)

The mock API is enabled by default while running `npm run dev`, so you can test the screens without a backend:
- Sign in: any valid email + any non-empty password.
- Sign up: use a valid name, email, phone, and password (8+ characters, one uppercase letter, one number).
- Forgot password: use a valid email, then send the code.
- Verification code: any 4 digits except `0000` succeeds in demo mode.
- An email containing `notfound` simulates an unknown account on Forgot Password.
- An email containing `exists` simulates an already-registered email on Sign Up.

Demo mode does not send real emails, create real accounts, or authenticate against a server.

### Connect the real backend

Copy `.env.example` to `.env`, then set:

```env
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:3000/api
```

Restart the Vite dev server after changing environment variables. The backend must implement the endpoints and JSON response contract in `docs/API_CONTRACT_Auth.md` and `docs/API_CONTRACT.md`, and allow CORS from the frontend origin.

## Routes

- `/signin`
- `/signup`
- `/forgot-password`
- `/password-recovery`
- `/enter-code`
- `/change-password`
- `/password-changed`

All auth pages use the same shared API client (`src/api/httpClient.js`) and combined API module (`src/api/authApi.js`).
