# WatchFlix

A movie and TV discovery site built with React, TypeScript, Vite and Tailwind CSS.
Movie/TV metadata comes from [TMDB](https://www.themoviedb.org/); playback uses third-party embed providers.

## Run locally

```bash
bun install
cp .env.example .env    # then add your TMDB API key
bun dev
```

The app calls `/api/tmdb`; a Vite dev middleware (`vite.config.ts`) forwards it to TMDB using the key from `.env`.

## Build

```bash
bun run build
```

## Deploy on Vercel

1. Import the repository into Vercel (the Vite preset is detected automatically).
2. Add an environment variable `TMDB_API_KEY` for Production and Preview.
3. Deploy.

`api/tmdb.ts` is a serverless function that talks to TMDB, so the API key stays on the server and never reaches the browser bundle. `vercel.json` adds the SPA fallback so routes like `/movies` and `/player/movie/123` work on refresh.
