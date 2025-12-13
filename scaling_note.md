## Scaling Notes

1. Frontend
- Use a CDN for assets and static pre-rendered pages
- Move to a static hosting service (Vercel/Netlify) with SSR for dynamic pages
- Enable code-splitting, caching, and server-side rendering where necessary

2. Backend
- Containerize (Docker) and deploy behind a load balancer
- Use managed DB (Postgres) with connection pooling
- Add rate-limiting, CORS, and centralized logging
- Use separate microservices for heavy workloads and queue background jobs

3. Security
- Use HTTPS/TLS
- Rotate secrets with a secrets manager
- Add refresh tokens and short-lived access tokens
