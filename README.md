# Blogging API

Simple blog API built with Node.js, Express, and MongoDB.

## Get started (Quick)

1. Install dependencies:
   npm install

2. Create a ´.env´ file with the variables (see below).

3. Start server:
   npm start

4. Perform tests:
   npm test

## Environment variables (required)

- MONGO_DB_URL — MongoDB connection string
- SECRET_KEY — secret JWT key
- TOKEN_EXPIRES_IN — token expiration time (e.g., 1 hour)
- PORT — server door (optional)

You can also have `.env.test` for testing.

## Useful scripts

- npm start — start the server
- npm test — run tests

(see `package.json`)

## Main endpoints

Authentication
- POST /api/auth/signup — register user
- POST /api/auth/signin — log in (receive token)

Blogs (some endpoints require authentication with Authorization: Bearer <token>)
- POST /api/blogs — create blog (authenticated)
  Body: { title, description?, tags?: [], body }
- GET /api/blogs — list published blogs (public)
  Query: page, per_page, keyword, tags ([]), sortBy, order
- GET /api/blogs/:id — get published blog (increments read_count)
- GET /api/blogs/myblogs — list user's blogs (authenticated)
  Query: page, per_page, state
- PUT /api/blogs/:id — update blog (owner only)
  Body: { title?, description?, tags?, body?, state? }
- PATCH /api/blogs/:id — publish blog (owner only) — set state = “published”
- DELETE /api/blogs/:id — delete blog (owner only)

Response patterns: JSON with fields such as `data`, `total`, `page`, `perPage`, `message`, or `error`.

## Models (summary)

- User: user data (first name, last name, email, password, etc.)
- Blog: title, description, body, author (ref. User), tags, status (draft/published), reading_time, reading_count, timestamps

## Pagination, search, and sorting

- Pagination by query `page` and `per_page` (defaults: page=1, per_page=20).
- Search by `keyword` searches title, description, and tags (case-insensitive).
- Filter by tags with `tags=tag1,tag2` (used with `$all`).
- Sorting by `sortBy` and `order` (asc/desc). Default sortBy: timestamp.

## Tests

- Tests use `.env.test` (if configured).
- Run: npm test

## Project structure (main files)

- server.js, app.js
- config/db.js
- controllers/
  - auth.controller.js
  - blog.controller.js
- models/
  - user.model.js
  - blog.model.js
- routes/
  - user.route.js
  - blog.route.js
- middleware/
  - auth.middleware.js
- utils/
  - readingTime.js
- tests/
  - auth.test.js
  - blog.test.js

## Quick notes

- JWT is used for authentication; include `Authorization: Bearer <token>` in protected routes.
- `readingTime` calculates reading time from the blog body.
- When a blog is published, `read_count` is automatically incremented.

## Final note

- This project is not yet fully complete. Some errors may be present, mainly in the testing section, and possibly in other features. All errors will be analyzed, verified, and corrected later.

- We appreciate your understanding! Feel free to explore the endpoints, run the tests, and suggest improvements. The goal is to continue improving the project to make it increasingly robust and functional.