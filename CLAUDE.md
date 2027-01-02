# RHA Advisory & Co. (Tax Assistance) website

Marketing site plus a small admin CMS for a Dhaka tax and advisory firm (`rha-advisory.com`).

Read only the relevant doc first, then only the files needed. If code and docs disagree, trust the code. Update the affected doc after structural changes.

## Stack
- Client: React 19, Vite 8, Tailwind CSS v4 (Vite plugin, no config file), React Router 7, lucide-react. Plain JSX, no TypeScript.
- Server: Node, Express 4 (CommonJS), multer uploads, mysql2. Mongoose is present but effectively unused.
- Deploy: Vercel (`vercel.json`, `api/index.js`), or one Node process serving `client/dist`.

## Commands (from the repo root)
- Install: `npm run install:all`
- API on port 5000: `npm run server`
- Client dev on port 3000, proxies `/api` and `/uploads` to 5000: `npm run client`
- Build: `npm run build` (writes `client/dist`)
- Serve the built site and API: `npm start`
- Lint: `npm run lint --prefix client` (oxlint; many existing warnings)
- Tests: none exist

## Folder map
- `client/src/App.jsx`: routes, initial data fetch, public/admin shell
- `client/src/pages/`: one file per route
- `client/src/components/`: page sections, layout, widgets, animation helpers
- `client/src/index.css`: global styles, brand utilities, keyframes
- `client/public/`: logo, client logos, team photos, homepage stock photos (`home/`), service photos (`service-photos/`; never name it `services/`, it would clash with the route), About hero background (`about/`), firm profile pages and PDF (`booklet/`, generated from `Firm Profile/`)
- `server/index.js`: Express app; `server/routes/api.js`: auth and most endpoints; `server/routes/content.js`: publications, clients, industries
- `server/config/`: `mysql.js` (schema, seeding, pool), `db.js` (Mongo)
- `server/data/seedData.js`: site content and database seed
- `Clients logo/`, `Tax Assistance Logo/`, `Team Photo/`, root `.docx` files: source material, not used at runtime

## Conventions
- Pages compose `PageHeader` plus a `*Section` component; data arrives as props from `App`.
- Links to the contact form can pass `state: { preSelectedService }` through React Router.
- API responses use `{ success, data | message }`.
- Colors come from the logo and live in `@theme` in `client/src/index.css` (`brand`, `brand-sky`, `brand-green`, `ink`, `navy`, `night`, `ice`). Use these tokens, not hex values. Tailwind's blue/sky/indigo/purple map to the logo blue; amber/yellow/emerald map to the logo green.
- Logos in `client/public/`: `logo.webp` (light backgrounds), `logo-light.webp` (dark backgrounds), `logo-mark.webp` (icon). Source: `Tax Assistance Logo/`.
- Homepage sizes are in px, taken from the reference; body text stays at 18px or more (client feedback, 21 Dec 2026).
- Every page must fit phones from 320px up with no sideways scroll. Form fields stay at 16px or more below 1024px (rule in `index.css`) so iPhones do not zoom.
- Header menu copies the rrh.com.bd order and labels (Services, Industries, Insights, About); keep it that way. Entries for services RHA does not offer were replaced with its own.
- Design direction: follow https://rrh.com.bd/ as a visual reference only. Use RHA's own branding, text, facts and images. See "Design direction" in docs/ai/architecture.md.

## Gotchas
- Content is duplicated: `HomePage`, `Hero`, `Navbar` and `Footer` hardcode text and contact details. Editing `seedData.js` alone does not change them.
- `clients`, `industries` and `library_resources` are seeded only when empty. With MySQL connected, later `seedData.js` edits to them do not appear.
- Without MySQL, form posts return success but save nothing. Uploaded files are still written. Publications, clients and industries are saved to JSON files in `server/storage`, which then override `seedData.js`.
- The root font size is 18px, so rem-based Tailwind sizes render 12.5% larger than usual.
- `Hero` has a `position: fixed` backdrop; content after it on the homepage needs an opaque background and higher z-index.
- Service pages, the Services menu and header search all read `client/src/components/serviceCatalog.js`, not `/api/services`. Add or edit a service there; `services` in `seedData.js` no longer feeds any page.
- `server/node_modules`, `server/.env` and an uploaded CV are tracked in git despite `.gitignore`. Never open or print `server/.env`.
- Admin security has known problems. See "Auth" in docs/ai/architecture.md before touching it.
- README.md is partly outdated (firm email, MongoDB as the main database).

## Docs: when to read
- docs/ai/architecture.md: request/data flow, auth, deployment, env vars, design direction
- docs/ai/code-map.md: finding the files for a feature or page
- docs/ai/data-and-api.md: tables, seed data, endpoints, uploads
