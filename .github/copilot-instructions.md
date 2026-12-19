# Repository Instructions

## Stack and layout

- This is a small Node.js/Express API using ES modules (`"type": "module"`).
- `src/server.js` creates the Express app, mounts route modules, and listens on port `5001`.
- Feature routes live under `src/routes/`. `src/routes/movieRoutes.js` is mounted at `/movies`, so its `/hello` route is `GET /movies/hello`.
- Prisma 7 is configured for PostgreSQL in `prisma/schema.prisma` and `prisma7.config.ts`.
- The Prisma client is generated into `src/generated/prisma/`; that directory is ignored by Git and must be regenerated after dependency or schema changes.
- Database configuration is read from `DATABASE_URL` in `.env`. `.env` is ignored and should not be committed.

## Setup and commands

Install dependencies from the repository root:

```powershell
npm install
```

Run the API with Nodemon:

```powershell
npm run dev
```

The development server is available at `http://localhost:5001`.

There is currently no build, lint, or test runner configured. `npm test` intentionally exits with an error because no test suite has been added. Do not report test passes for `npm test`; add an actual test script and framework before using it as a verification command.

Prisma commands:

```powershell
npx prisma generate
npx prisma validate
npx prisma migrate dev
npx prisma studio
```

Use `npx prisma migrate dev --name <name>` for a new development migration once the schema has models and `DATABASE_URL` has been configured.

## API conventions

- Keep the Express entry point in `src/server.js` focused on app setup and route mounting.
- Add route modules in `src/routes/` and export them as the default Express router.
- Mount new router modules by a stable API prefix in `src/server.js`.
- Use named, descriptive routes in the router modules rather than defining endpoints directly in `src/server.js`.
- Use ES module `import`/`export` syntax consistently.

## Prisma conventions

- Edit `prisma/schema.prisma`, not files under `src/generated/prisma/`.
- Run `npx prisma generate` after changing the schema or installing/upgrading Prisma so the generated client matches the project.
- Keep datasource configuration in `prisma7.config.ts`; it loads `DATABASE_URL` from `.env`.
- If database access is added, share a single Prisma client instance rather than creating a client for each route or request.
