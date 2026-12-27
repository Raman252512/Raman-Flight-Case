# Raman Flight Case

**Website: [ramanflightcase.in](https://ramanflightcase.in/)**. Custom flight cases in Mumbai, Vasai and Virar.

A responsive website for custom flight cases, with a product gallery, a contact and quote page, direct WhatsApp links, and a private quote inbox. The site uses Node.js 22 or newer and has no runtime package dependencies.

## Run locally

From this checkout:

```powershell
npm start
```

Open http://127.0.0.1:3000/. Admin is at http://127.0.0.1:3000/admin. Set a unique admin password of at least 16 characters via `ADMIN_PASS` or an ignored `.env.local` file before starting Node. This checkout has a generated local password in that file; never commit it or share it in chat. Environment credentials take precedence. Quotes are saved to the inbox; the application does not send email notifications. Admin can review requests, export a CSV, manage gallery media, sign out, or explicitly confirm a local bulk deletion.

```powershell
npm test
```

The integration test uses synthetic records in a temporary directory. It does not use or modify business data.

## Cloudflare Pages

The existing Pages project is named `raman-flight-case`. Its production branch is `main`, build command is `npm run build`, and output directory is `dist`. Git auto deployments require a working GitHub connection in Cloudflare; direct Wrangler deployments alone do not reconnect it. Use Node.js 22 or newer for builds. The build packages only public assets and the Pages Worker, including the shared server utilities. Do not serve the repository root.

The Worker receives quotes at `/submit` and saves them through the private `QUOTES_DB` D1 binding in `wrangler.jsonc`. Apply the idempotent `cloudflare/schema.sql` to the existing database before deploying this version; it adds media metadata and AI usage tables without deleting quotes. Do not import customer records into a preview database or commit them to Git. Disable preview branch deployments unless you configure a separate preview database.

View quote records in the Cloudflare D1 dashboard. The site's `/admin` uses an ID and password that the owner chooses on a one-time page, `/admin/setup?key=...`. To create or reset the login, generate 32 random bytes as hex, add the SHA-256 (hex) of that text and an expiry in milliseconds to the `admin_setup` table, and open the link with the original key. Only a salted PBKDF2 hash of the password is stored, in `admin_account`. The hosted site no longer reads `ADMIN_PASS`. The Pages inbox displays the latest 100 requests; CSV export includes the latest 1,000. The hosted inbox does not include bulk deletion; manage retention through the private D1 console.

## Self-hosted Node server

Run this as a Node application. Static hosting alone cannot receive quotes. Put it behind HTTPS and set `NODE_ENV=production`, `PUBLIC_ORIGIN` to the final origin (no trailing slash), and `ADMIN_PASS` through the host's secret settings. Set `HOST=0.0.0.0` only if the platform requires it; the default is loopback. Set `PORT` as required by the host.

Point `SUBMISSIONS_FILE` to a JSON file on a private persistent volume and back it up. The default path is `.data/contact-submissions.json`; use one Node process with this file-based store. Use a shared database before scaling to multiple processes. Rate limits use the direct connection address; when requests are all relayed by one proxy, use a trusted edge rate limiter and account for the shared address.

To migrate existing requests, place the previous JSON array at the private storage path while the server is stopped. Keep it and exported CSVs out of Git. The prior repository history contains a submission file; removing it from the current tree does not erase old revisions or copies. If those records contain real customer details and the repository was shared, review access and follow your incident process before making it public.

## Content

### Admin media studio

The authenticated `/admin` dashboard has **Photos & videos**. Upload a title and JPG, PNG, WebP, MP4 or WebM (maximum 20 MB each, 200 items). Uploads default to drafts. Select **Publish in the website gallery immediately**, or publish later from the media card. **Hide from website** unpublishes an item without deleting its stored file. Published media appears alongside the original case photos. Keep copies of source media for backups.

Locally, files and metadata stay in the private `.data/media` folder (or alongside `SUBMISSIONS_FILE`). Production requires an existing or newly provisioned private R2 bucket bound as `MEDIA_BUCKET`, plus D1 for metadata. Keep R2 public access disabled: `/media/:id` serves only published records and `/api/media` lists them. Add the actual bucket name to `r2_buckets` in Wrangler after provisioning it; do not put credentials in the config. Without the binding the dashboard clearly disables production uploads. R2 plan/account activation, if requested by Cloudflare, must be completed by the owner; do not purchase a paid service automatically.

### AI and social contact menu

The animated arrow opens WhatsApp, Instagram, and Facebook options. Instagram opens [@ramanflightcase](https://www.instagram.com/ramanflightcase/). Facebook links to `/social-coming-soon` until that page exists. Animations respect reduced-motion preferences. Without JavaScript, the original WhatsApp link still works.

WhatsApp opens an AI chat first. The server-side `/api/chat` endpoint uses Cloudflare Workers AI through binding `AI` and never exposes an API key. Messages are not saved in the quote inbox. Replies cannot confirm prices or delivery promises; the visitor chooses **Continue on WhatsApp** to open their questions as a draft message. Rate limits cap usage at 20 requests per IP per 15 minutes and 40 requests globally per UTC day. Local `npm start` displays a clear unavailable message because Node has no Workers AI binding; production must have that binding authorized. The endpoint fails safely if AI is unavailable and still offers human WhatsApp help. Validate an actual production AI reply after deployment; mocked integration tests do not prove provider availability.

Public files live in `public/`. The published phone, address, and WhatsApp number were carried over from the original site. Confirm the business email before publishing an email link; the address in the previous version was not verified. The gallery uses the two available case photos rather than presenting unrelated images as completed work.
