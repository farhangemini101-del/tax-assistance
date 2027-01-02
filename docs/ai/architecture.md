# Architecture

## Modules
- **Client** (`client/`): single-page app. `main.jsx` renders `App`, which owns the router and shared data.
- **API** (`server/`): `index.js` builds and exports the Express app; `routes/api.js` holds admin auth and most handlers; `routes/content.js` handles publications, clients and industries, with uploads in `routes/uploads.js`.
- **Vercel bridge** (`api/index.js`): re-exports the Express app as a serverless function.

## Request and data flow
1. `App` calls eight endpoints together on mount: firm, services, portfolio, clients, industries, team, library, vacancies.
2. The results go to pages as props. One network or JSON parse failure leaves all of them empty, because they share one `Promise.all`. `App` sets `loading` but renders no loading state.
3. `HomePage` uses only the `team` prop; its other content is in hardcoded arrays.
4. `ContactSection` and `CareerSection` post multipart forms. `AdminPage` does its own fetching.
5. Firm, services, portfolio, team and vacancies always come from `server/data/seedData.js`. Clients, industries and library use MySQL if a pool exists, otherwise JSON files in `server/storage`, which start from seed data.

`AppContent` hides `Navbar`, `Footer` and `StatutoryCommandWidget` on `/admin` and `/cms`.

## Databases
- `initMySQL` creates the database and tables, then seeds. On connection failure the pool stays null and handlers use their fallback.
- `connectDB` also attempts MongoDB, but no route uses the Mongoose models or their JSON-file helpers in `server/models/`.
- Startup does not wait for either connection, so early requests can hit the fallback path.

## Auth
- `POST /api/admin/login` checks a fixed username list and one password, then issues a random token.
- Tokens live in the in-memory `activeAdminSessions` map, with no expiry. A restart logs everyone out. On Vercel, sessions may fail between instances (UNVERIFIED in production).
- `AdminPage` stores the token as `ta_cms_token` in localStorage or sessionStorage and sends it as a Bearer header. `verifyAdminAuth` guards admin endpoints.
- Known problems:
  - The password has a hardcoded fallback in `server/routes/api.js`.
  - The public login screen in `AdminPage` can reveal and autofill default credentials (`showCredHelper`).
  - `/uploads` is served publicly, including CVs, and multer has no file-type filter.
  - CORS allows every origin, and login has no rate limit.

## Environment variables
Names taken from code; there is no `.env.example`.
- `PORT`, `NODE_ENV`, `VERCEL`
- `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`
- `MONGODB_URI`
- `ADMIN_PASSWORD`

## Deployment
- Vercel installs root and client packages, builds `client/dist`, and rewrites `/api/*` and `/uploads/*` to the function. Everything else goes to `index.html`.
- Vercel uploads go to the temp directory, so they are not durable. Admin uploads (PDFs, logos, photos) are refused there with a clear message.
- Outside Vercel, `server/index.js` serves `client/dist` if it exists at startup.
- Live hosting and which databases are configured there: UNVERIFIED.

## External services
- Google Fonts (Inter, Poppins), loaded in `client/index.html`
- Google Maps and WhatsApp links in `ContactSection`; no email service or analytics was found in the server code

## Design direction
Reference: https://rrh.com.bd/ (homepage compared at 1440x810 on 2026-12-27). Copy the layout rhythm and interactions, never its logo, photos, text or statistics.

Content rules from the client: keep "RHA Advisory & Co." as the main heading, keep body text at 18px or more, and never say the firm itself provides statutory audits.

Work goes page by page, with approval between pages:
- Done: Home (`/`), header and its menus, footer alignment.
- Awaiting approval: About (`/about`), modelled on https://rrh.com.bd/about. It still has placeholders: the wide photo (Dhaka skyline instead of a team photo) and the dummy leadership cards. Both are marked `PLACEHOLDER` in `components/AboutSection.jsx`.
- Awaiting approval: Who We Are (`/firm-profile`), modelled on https://rrh.com.bd/firm-profile. The booklet text is a draft based on `seedData.js`; the client has not reviewed it. On phones it shows one page at a time (the reference shows a tiny spread).
- Awaiting approval: Insights (`/library` and its articles), `/tax-insights`, `/regulatory-insights`, modelled on the same pages of rrh.com.bd. Articles without an uploaded PDF show the Firm Profile as a placeholder. The FAQs and SRO tracker are RHA extras. The SRO and circular numbers in `SROTrackerWidget` have no source on file: UNVERIFIED.
- Awaiting approval: Industries (`/clients`), RHA's own design at the client's request, not modelled on the reference: a street where each industry is a building and each lit window is one client (a CNG drives to the chosen one), the chosen industry below it, then an apartment block with 250 windows for personal tax. The hospitality, bio-science and pharma photos are CC0 from Wikimedia Commons.
- Awaiting approval: Services (`/services`), the four category pages and 25 sub-service pages, modelled on `/service`, `/tax`, `/business-services-outsourcing` and sub-pages such as `/tax/corporate-tax-services` of rrh.com.bd. The reference's FAQs, team video and success stories are left out because RHA has no content for them. Service wording is a draft based on `seedData.js`. Photos in `client/public/service-photos/` are CC0 or public domain, from StockSnap (found through Openverse) and Wikimedia Commons.
- To do: Team, Contact, Career.

Reusable pieces: `components/MotionReveal.jsx`, and `home-container`, `home-label`, `home-title` in `client/src/index.css`.

Intentional homepage differences: colors from the RHA logo, four service cards instead of three, 18px body text, and still photos instead of video.

Inner pages of the reference other than About, Firm Profile, Insights and Services: UNVERIFIED.
