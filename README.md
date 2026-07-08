# Notice Board CRUD

A responsive Notice Board built with Next.js Pages Router, Prisma, and a hosted PostgreSQL database.

## Tech Stack

- Next.js Pages Router under `pages/`
- Prisma Client and Prisma migrations
- Hosted PostgreSQL through `DATABASE_URL`
- Plain CSS responsive styling

## Features

- Create, read, update, and delete notices end to end.
- API routes under `pages/api/notices`.
- Server-side validation for required title, body, valid category, valid priority, and valid publish date.
- Urgent notices ordered first by the Prisma database query and shown with a red badge.
- Delete confirmation before the DELETE request is sent.
- Responsive card layout for phone and desktop.

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and set a hosted PostgreSQL connection string:

   ```bash
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
   ```

3. Apply the Prisma migration:

   ```bash
   npx prisma migrate deploy
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## API Routes

- `GET /api/notices` lists notices with Urgent notices first.
- `POST /api/notices` creates a notice.
- `GET /api/notices/:id` reads one notice for editing.
- `PUT /api/notices/:id` updates a notice.
- `PATCH /api/notices/:id` also updates a notice.
- `DELETE /api/notices/:id` deletes a notice.

## Improve With More Time

I would add authenticated admin access so only approved users can create, edit, or delete notices.

## AI Usage

AI was used to scaffold the Next.js Pages Router project, write the Prisma schema and API routes, build the responsive UI, and prepare this README. The project requirements and final behavior were checked against the assignment criteria.
