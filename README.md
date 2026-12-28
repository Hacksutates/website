# Сайт психолога

```
frontend/   Next.js site (links page "/" and prices page "/prices"), deployed to Cloudflare Workers
backend/    reserved for the future API (empty for now)
```

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

- Name, subtitle and links: `frontend/src/data/links.ts`
- Services, durations, prices (₸) and the benefits row: `frontend/src/data/prices.ts`
  A `price: null` shows "Цена уточняется"; set a number like `25000` to show `25 000 ₸`.
- Colors: CSS variables at the top of `frontend/src/app/globals.css`

## Deploy to Cloudflare

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare), so server code and API routes can be added later without changing hosting.

From your computer:

```bash
cd frontend
npx wrangler login
npm run deploy
```

Or from Git: push the repo to GitHub, then in the Cloudflare dashboard go to **Workers & Pages → Create → Import a repository**, set the root directory to `frontend`, the build command to `npx opennextjs-cloudflare build` and the deploy command to `npx opennextjs-cloudflare deploy`.

`npm run preview` builds the site and runs it locally in the Workers runtime, to check it before deploying.

## Практики (/shop)

Товары: `frontend/src/data/products.ts`. Покупка идёт через WhatsApp, номер задан в `frontend/src/app/shop/[id]/page.tsx`.
