# Tutor

Shared repo for **Saige**, a K–5 math mastery tutor for Florida home-education families. Tagline: “Small steps. Real understanding.”

Start at [docs/README.md](docs/README.md).

## Saige

Saige is the Next.js app at the repository root: parent accounts, a short diagnostic, mastery practice, a no-login example, a weekly note, and a printable portfolio. It does not show model-written text to children, does not offer chat, and does not call a third-party analytics service. Product context is in [docs/PRODUCT_BRIEF.md](docs/PRODUCT_BRIEF.md).

The folder [k5-tutor-demo/](k5-tutor-demo/) is an earlier prototype. It is kept so that deployment is not removed. It is not the product.

Open [http://localhost:3000](http://localhost:3000) for the landing page, [http://localhost:3000/demo](http://localhost:3000/demo) for the example (Leo, grade 4, no account).

### How to run

Postgres first. Docker:

```bash
docker run --name beacon-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=beacon \
  -p 5432:5432 -d postgres:16
```

Or use a Neon dev branch and copy its pooled and direct connection strings. `DATABASE_URL` is what the app uses. `DATABASE_URL_UNPOOLED` is the direct URL Prisma uses for `db push`. On a local Postgres server, set them to the same URL.

```bash
npm install
cp .env.example .env
# Set DATABASE_URL, DATABASE_URL_UNPOOLED, and a JWT_SECRET of at least 32 characters.
npx prisma db push
npm run db:seed
npm test
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The seed is safe to run again. It upserts item templates and the two demo accounts, creates Sam and Riley only if those nicknames are missing, and writes Riley's sample week only for skills that do not already have a mastery row. It refreshes the demo account passwords and does not delete households or practice.

| Who | Email | Password |
| --- | --- | --- |
| Parent | parent@example.com | homeschool-demo |
| Admin | admin@example.com | admin-demo-change |

Sam is grade 2 with no attempts. Riley is grade 3 with a week of practice, an approved plan, alerts, and a weekly note. You can also register a new parent. Children are stored as a nickname and a grade only.

Vitest does not open Postgres. With the app running, `node scripts/smoke.mjs` walks register, diagnostic, plan approval, practice, and export.

### Deploy on Vercel

Vercel runs `npm run vercel-build`:

```bash
prisma generate && prisma db push --skip-generate && tsx prisma/seed.ts && next build
```

Set these for Production and Preview. Do not commit `.env`. Auth cookies are `Secure` on HTTPS.

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Neon pooled URL |
| `DATABASE_URL_UNPOOLED` | Neon direct URL |
| `JWT_SECRET` | Random string, at least 32 characters. The server throws on boot if this is missing or shorter. |
| `NEXT_PUBLIC_APP_URL` | `https://<your-project>.vercel.app` |
| `NEXT_TELEMETRY_DISABLED` | `1` |
