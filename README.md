# Movie List API

A Node.js and Express API for user accounts, a movie catalogue, and personal watchlists. It uses PostgreSQL through Prisma and protects watchlist routes with JWT authentication.

## Tech stack

- Node.js with ES modules
- Express 5
- PostgreSQL
- Prisma 7 with the PostgreSQL driver adapter
- JWT authentication and bcrypt password hashing
- Zod request validation

## Getting started

### Requirements

- Node.js and npm
- A PostgreSQL database

### Install dependencies

```powershell
npm install
```

### Configure environment

Create a `.env` file in the project root:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
```

`DATABASE_URL` is required. Keep `.env` private; it is excluded from Git.

### Generate the Prisma client and prepare the database

```powershell
npx prisma generate
npx prisma validate
npx prisma migrate dev
```

The Prisma schema is in `prisma/schema.prisma`; Prisma configuration and the datasource URL are in `prisma7.config.ts`. Regenerate the client after changing the schema.

### Run the API

```powershell
npm run dev
```

The API listens on port `5001`.

## API routes

| Prefix | Endpoints | Description |
| --- | --- | --- |
| `/auth` | `POST /register`, `POST /login`, `POST /logout` | Account registration, login, and logout |
| `/watchlist` | `POST /`, `PUT /:id`, `DELETE /:id` | Add, update, and remove a user's watchlist items |
| `/movies` | `GET /hello`, `GET /`, `POST /`, `PUT /`, `DELETE /` | Movie route scaffolding |

Watchlist endpoints require a valid JWT. Send it as an `Authorization: Bearer <token>` header or use the `jwt` cookie set during login. The add route accepts a `movieId` and optional `status`, `rating`, and `notes`; status values are `PLANNED`, `WATCHING`, `COMPLETED`, and `DROPPED`. The `:id` parameter for update and delete refers to a watchlist item ID.

> **Development status:** The `/movies` handlers currently return placeholder responses and are not connected to the Prisma movie model. Watchlist update and delete handlers are still in development. The project does not yet have an automated test suite or configured lint/build scripts.

## Database models

- **User**: account details and relations to created movies and watchlist entries.
- **Movie**: title, overview, release date, genres, runtime, poster URL, and creator.
- **WatchListItem**: a user's movie entry, status, optional rating, and notes. Each user can add a given movie once.

## Seed data

The sample movie script is available as:

```powershell
npm run seed:movies
```

It requires the creator account ID configured in `prisma/seed.js` to exist in the database. The script inserts sample movies; running it again inserts another set.

## Project layout

```text
prisma/                 Prisma schema, migrations, and seed script
src/config/             Database client setup
src/controllers/        Route handlers
src/middleware/         Authentication and request validation
src/routes/             Express routers
src/utils/              Shared utilities, including JWT generation
src/validator/          Zod request schemas
src/server.js           Express app and server entry point
```
