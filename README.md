# NAGA MUSIC AI

Full-stack Next.js project scaffold for an Indonesian AI music creation platform.

## Included
- Responsive music studio interface
- Prompt, genre, mood, vocal/instrumental and custom-lyrics controls
- Local browser library for successfully generated tracks
- Server-side API route (`/api/generate`)
- Health endpoint (`/api/health`)
- Environment-variable setup; secrets are not exposed to the browser

## Run locally
Requires Node.js 18.17+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Important: real music generation
The interface and server routes are implemented, but generation is intentionally not faked. The project does **not** contain a Suno API credential or a guessed/undocumented endpoint. The `/api/generate` route returns a clear setup response until authorized provider access and its official API contract are available.

When official access is granted:
1. Put the provider base URL and API key in the server environment (`SUNO_API_BASE_URL`, `SUNO_API_KEY`).
2. Implement the documented create-task, task-status, and audio-result calls in `app/api/generate/route.ts` (and add a status route if the provider uses async jobs).
3. Add authentication, rate limiting, usage metering, payment integration, and persistent database storage before opening public signups.

## Deployment
Deploy to a Node-compatible host such as Vercel. Set environment variables in the hosting dashboard; never commit `.env.local`.

## Current scope
This is a working application codebase, not a live hosted website. A domain, hosting account, authorized music-generation API, user authentication, and payment provider are still required for a public production launch.
