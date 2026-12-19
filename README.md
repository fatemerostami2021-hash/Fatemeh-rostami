# Fatemeh Rostami — portfolio

Bilingual Persian/English portfolio built with Next.js App Router, TypeScript, PostgreSQL and Drizzle ORM. Project location: `E:\fatemeh-rostami`.

## Run locally

PostgreSQL 18 is installed locally. The `fatemeh_portfolio` database and `contact_requests` table have been created.

1. `.env.local` contains the local connection string and is ignored by Git. Never commit it.
2. Install packages after cloning with `npm install`.
3. Apply checked-in SQL migrations with `npm run db:migrate`.
4. Start the website with `npm run dev` and open `http://localhost:3000` (if that port is in use, Next.js picks the next available one).

The English page is at `/en`. The contact API validates submissions on the server and saves them in PostgreSQL. The database password stays on the server in `.env.local`.

To update the database schema, edit `src/db/schema.ts`, run `npm run db:generate`, inspect the generated SQL under `drizzle/`, then apply with `npm run db:migrate`.

## Hosting

The project currently uses the PostgreSQL Node driver for local development. A Cloudflare Workers deployment will need the Cloudflare OpenNext adapter and a serverless PostgreSQL adapter such as Neon. Update the public site URL and domain metadata after choosing your domain.

## Article feedback

Apply `npm run db:migrate` against the intended PostgreSQL database before enabling article feedback. The site uses `DATABASE_URL` on the server. On Vercel, configure it in the project environment variables and apply the checked-in migrations to that database from a trusted environment.

Ratings are saved per article and browser cookie. Readers can change their rating. Comments are held for review and appear after approval. To review pending comments, use your PostgreSQL client.

```sql
SELECT id, slug, name, message, created_at FROM article_comments WHERE approved = false ORDER BY created_at DESC;
```

Approve a reviewed comment by replacing the UUID below with its ID.

```sql
UPDATE article_comments SET approved = true WHERE id = 'REPLACE-WITH-COMMENT-UUID';
```
