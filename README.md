# Better Auth — Demo Project

A small demo showing a safer authentication pattern (access + refresh tokens, secure cookies, token rotation, and simple session handling). Use this README to get the project running locally and to understand configuration choices.

## Table of contents

- Project overview
- Requirements
- Quick start (local)
- Environment variables
- Common scripts
- Endpoints
- Security notes
- Development & testing
- Troubleshooting
- License

## Project overview

This repository demonstrates a "better" auth flow:

- Short-lived access tokens (JWT) for API calls
- Long-lived refresh tokens stored securely (HTTP-only cookies or DB)
- Rotation and revocation of refresh tokens
- Example endpoints for register / login / refresh / logout / profile

The code is purposely small to focus on patterns and security tradeoffs.

## Requirements

- Node.js 18+ (or LTS)
- npm or yarn
- Optional: Docker & Docker Compose (for DB)

## Quick start (local)

1. Clone the repo
   ```bash
   git clone <repo-url> better-auth
   cd better-auth
   ```
2. Copy environment template
   ```bash
   cp .env.example .env
   ```
3. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```
4. Start a local database (Postgres shown as example)
   - Using Docker:
     ```bash
     docker compose up -d
     ```
5. Run migrations / seeds (if provided)
   ```bash
   npm run migrate
   npm run seed
   ```
6. Start the app
   ```bash
   npm run dev
   # or production
   npm start
   ```
7. Visit: http://localhost:3000 (adjust port from .env)

## Environment variables (.env)

Populate .env with values appropriate for your environment. Example variables used by the demo:

```
PORT=3000
NODE_ENV=development

# JWT
ACCESS_TOKEN_SECRET=replace_with_strong_secret
ACCESS_TOKEN_EXP=15m
REFRESH_TOKEN_SECRET=replace_with_strong_secret
REFRESH_TOKEN_EXP=30d

# DB (Postgres example)
DATABASE_URL=postgres://user:password@localhost:5432/better_auth_demo

# Cookie settings
COOKIE_SECURE=false   # true in production with HTTPS
COOKIE_DOMAIN=localhost
```

A .env.example is included with placeholders.

## Common scripts

- npm run dev — start in development (watch mode)
- npm start — start production server
- npm run test — run tests
- npm run migrate — apply DB migrations
- npm run seed — seed sample users

## API Endpoints (example)

- POST /api/auth/register — create a new user
- POST /api/auth/login — authenticate and issue tokens
- POST /api/auth/refresh — exchange refresh token for new access token
- POST /api/auth/logout — revoke refresh token and clear cookie
- GET /api/me — protected route, requires valid access token

All endpoints are documented in the code and/or API docs folder if present.

## Security notes & recommendations

- Always run behind HTTPS in production (set COOKIE_SECURE=true).
- Use strong, random secrets for ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET.
- Keep access tokens short-lived and validate signatures.
- Store refresh tokens server-side (or use rotating refresh tokens) to enable revocation.
- Use HTTP-only, SameSite cookies for refresh tokens when possible.
- Apply rate limiting, input validation, and sanitize user input.
- Consider using libraries like helmet, csurf, and express-rate-limit (or framework equivalents).

## Development & testing

- Use the provided sample accounts or seed script for quick testing.
- Add unit and integration tests covering token lifecycle, edge cases, and revocation.
- Use Postman / curl for manual testing; example:
  ```bash
  # login
  curl -i -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"alice@example.com","password":"password"}'
  ```

## Troubleshooting

- "Invalid token" — check secrets and clock skew; ensure tokens signed with same secret.
- DB connection errors — verify DATABASE_URL, DB container is running, and migrations are applied.
- Cookies not set in browser — check SameSite and secure flags; use HTTPS for secure cookies.

## Contributing

Contributions are welcome. Open issues for bugs or feature requests. Follow existing code style and add tests for new behavior.

## License

See LICENSE file for license information (or add your preferred license).

---

If you want, I can:

- generate a .env.example for this demo,
- add example Postman requests,
- or scaffold a minimal server implementation (Express / Fastify / Next API).
  Tell me which you prefer.
