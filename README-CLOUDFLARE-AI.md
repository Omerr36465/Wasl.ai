# Cloudflare AI Assistant Setup

This project already sends chat messages to `/api/assistant`, which proxies requests to Cloudflare Workers AI using the REST API.

Required environment variables:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `CF_AI_MODEL` (optional, defaults to `@cf/meta/llama-3.1-8b-instruct`)

For local development, copy these values into `.env.local`.
For deployment on Vercel/Netlify, add them in the platform environment settings.

The assistant UI is in `components/floating-actions.tsx` and the server route is in `app/api/assistant/route.ts`.
