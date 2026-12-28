# Pages CMS

See the [self-hosting guide](https://pagescms.org/docs/self-hosting/) for GitHub App, database and deployment setup.

For local development, copy `.env.example` to `.env.local` in this directory and set a new local authentication secret. Run `npm ci`, then run `npm run setup:github-app`, `npm run migrate -- --local` and `npm run dev`.

## Upgrading this fork

Use `deployment/vercel` as the Vercel root directory and select Other as the framework. This app pins the published Pages CMS package. Update its version and lockfile together when upgrading the upstream source.

Back up the v2 PostgreSQL database before cutover. Configure a separate hosted libSQL database with `DATABASE_URL` and `DATABASE_AUTH_TOKEN`. Set `BETTER_AUTH_URL` to the public CMS URL, retain the existing secrets and GitHub App credentials, and configure `ADMIN_EMAILS` and `PAGESCMS_MEDIA_MAX_BYTES=3145728`.

In this project's Vercel Production environment, Neon manages `DATABASE_URL`. Set the libSQL URL as `PAGESCMS_DATABASE_URL` and the token as `DATABASE_AUTH_TOKEN`. The production build runs migrations against the override. For local CLI migrations use `DATABASE_URL` directly. To transfer collaborator assignments, set `COLLABORATORS_SOURCE_URL` to the v2 PostgreSQL connection string and run `npm run migrate:2x`. Users sign in again. Verify `/api/health`, GitHub login and collaborator access after deployment.

See the [vercel deployment guide](https://pagescms.org/docs/self-hosting/vercel/) for remote database and deployment setup.
