# Backend (future)

This folder is reserved for the API (bookings, payments, reviews, admin, etc.). Nothing here is deployed yet.

Suggested setup when the time comes:

- A Cloudflare Worker (for example with [Hono](https://hono.dev)) and a D1 database or KV, deployed with `wrangler` from this folder.
- The frontend reads its address from an env var such as `NEXT_PUBLIC_API_URL`, or the two Workers are connected with a service binding in `frontend/wrangler.jsonc`.

Small server-side tasks (a contact form, for example) can also live in the Next.js app itself as Route Handlers or Server Actions, because the frontend already runs on Workers.
