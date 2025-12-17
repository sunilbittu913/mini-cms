# Mini-CMS

A multi-tenant headless CMS built with Next.js, NestJS, and PostgreSQL.

## Stack

- **Frontend:** Next.js (React)
- **Backend API:** NestJS
- **Database:** PostgreSQL with Prisma ORM
- **Containerization:** Docker & Docker Compose

## Features

- 🏢 **Multi-tenancy** - Data isolation via PostgreSQL Row-Level Security (RLS)
- 🔐 **JWT Authentication** - Secure API access with role-based permissions
- 📝 **Dynamic Content Types** - Define content schemas using JSON Schema
- 🖼️ **Asset Management** - Upload files via presigned URLs to S3/compatible storage
- 🚀 **Developer-Friendly** - Full stack running in < 10 minutes

## Prerequisites

- Node.js 20+ with npm ≥ 9
- Docker & Docker Compose
- (Optional) NestJS and Next.js CLIs: `npm i -g @nestjs/cli`

## Quick Start

### 1. Clone and Configure

```bash
git clone https://github.com/your-org/mini-cms.git
cd mini-cms
cp .env.example .env
# Edit .env with your secrets
```

### 2. Start with Docker (Recommended)

```bash
docker compose up --build
```

This starts:
- PostgreSQL on port 5432
- NestJS API on port 4000
- Next.js Web on port 3000
- pgAdmin on port 8080 (optional)

### 3. Manual Development Setup

**API (NestJS):**

```bash
cd api
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

**Web (Next.js):**

```bash
cd web
npm install
npm run dev
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/register` | POST | Register a new user |
| `/auth/login` | POST | Login and receive JWT |
| `/tenants` | POST/GET | Manage tenants |
| `/content-types` | POST/GET | Define content schemas |
| `/entries` | POST/GET/PUT/DELETE | Manage content entries |
| `/assets/upload-url` | POST | Get presigned upload URL |
| `/assets/confirm` | POST | Confirm asset upload |

## Folder Structure

```
mini-cms/
├── docker-compose.yml
├── .env.example
├── api/                  # NestJS Backend
│   ├── Dockerfile
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── auth/
│       ├── tenants/
│       ├── content-types/
│       ├── entries/
│       └── assets/
└── web/                  # Next.js Frontend
    ├── Dockerfile
    ├── pages/
    ├── components/
    └── types/
```

## Testing Checklist

- [ ] `docker compose up` runs without errors
- [ ] Swagger UI accessible at http://localhost:4000/docs
- [ ] Register user and receive JWT
- [ ] Create tenant, content-type, and entry
- [ ] Entries display on Next.js frontend
- [ ] RLS isolation works (Tenant A can't see Tenant B data)

## Security Hardening (Production)

- Rotate all secrets (`JWT_SECRET`, `POSTGRES_PASSWORD`, `S3_SECRET`)
- Enable HTTPS with reverse proxy (Caddy/NGINX + Let's Encrypt)
- Use PostgreSQL SSL and connection pooling (PgBouncer)
- Scan Docker images for vulnerabilities
- Set up automated database backups

## Documentation

- Swagger UI: http://localhost:4000/docs
- Prisma Studio: `cd api && npx prisma studio`
- [Next.js Docs](https://nextjs.org/docs)
- [NestJS Docs](https://docs.nestjs.com)
- [Prisma Docs](https://www.prisma.io/docs)

## License

MIT
