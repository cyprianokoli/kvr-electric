# KVR Electric

Marketing site for KVR Electric Ltd. — Edmonton's trusted residential electricians since 1979.

Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Original Stitch design reference lives in `design/`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no extra build settings needed.
4. Click **Deploy**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel
```

Follow the prompts. Production URL is assigned on first deploy.

## Project structure

```
src/
  app/           # Next.js App Router (layout, page, globals)
  components/    # UI sections (Hero, Services, FAQ, etc.)
  lib/           # Constants and utilities
design/          # Original Stitch HTML, design tokens, screenshot
```
