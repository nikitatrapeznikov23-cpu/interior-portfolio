# CMS setup for TRAPEZNIKOV DESIGN

The existing Vite site is served by a Cloudflare Worker with Static Assets. The Worker entrypoint in `worker/index.js` adds same-origin API routes and serves the existing `dist` directory unchanged.

## Cloudflare resources to create

1. Create a D1 database named `interior-portfolio-db`.
2. Run `migrations/0001_init.sql` against that database.
3. Create an R2 bucket named `interior-portfolio-media`.
4. In the Worker settings, add bindings:
   - D1: variable name `DB`, select `interior-portfolio-db`.
   - R2: variable name `MEDIA`, select `interior-portfolio-media`.
5. Add Worker secrets:
   - `ADMIN_PASSWORD`: a unique strong password for the admin panel.
   - `SESSION_SECRET`: a random secret of at least 32 characters.
6. Redeploy the Worker after adding the bindings and secrets.

The admin panel is available at `/admin`. Uploads are limited to 20 MB and accepted image types are JPEG, PNG, WebP and AVIF.

## Deployment

The repository's Cloudflare build already uses `npm run build` and `npx wrangler deploy`. The new `wrangler.jsonc` declares the Worker entrypoint and binds the Vite `dist` folder as static assets. No Cloudflare account credentials or secrets are stored in the repository.

## API

- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session`
- `GET /api/projects` (published projects)
- `GET /api/admin/projects`, `POST /api/admin/projects`
- `PUT /api/admin/projects/:id`, `DELETE /api/admin/projects/:id`
- `POST /api/admin/uploads`
- `GET /media/:key`

The public React portfolio still uses its existing presentation data until the real projects and gallery assets are migrated into the CMS. The CMS API is prepared separately so existing page design and content are not silently replaced during infrastructure setup.
