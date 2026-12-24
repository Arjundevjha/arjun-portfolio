# Portfolio Project Rules

- **Serverless Function Hygiene**: Maintain `outputFileTracingExcludes` in `next.config.mjs` so static assets do not bloat Vercel serverless function bundles (10 GB cap).
