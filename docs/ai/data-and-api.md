# Data and API

## MySQL tables
Defined in `createTables` in `server/config/mysql.js`. There are no foreign keys and no migrations; changing the code does not alter an existing table.

| Table | Key | Columns |
| --- | --- | --- |
| `inquiries` | `id` auto-increment | fullName, organization, email, phone, serviceRequired, message, attachment, status (`New`), notes, createdAt, updatedAt |
| `applications` | `id` auto-increment | fullName, email, phone, positionId, positionTitle, coverLetter, resumeUrl, status (`Submitted`), notes, appliedAt, updatedAt |
| `clients` | `id` slug | name, category, priority (`2nd`), logo, createdAt |
| `industries` | `id` slug | name, description, services (JSON array), categories (JSON array), image, position, createdAt |
| `library_resources` | `id` string | title, category, year, format, size, description, downloadUrl, publishedDate, createdAt |

`applications.positionId` loosely refers to a vacancy `id` in seed data, or `general`. It is not enforced.

## Seed data
`server/data/seedData.js` exports:
- `firmInfo`: identity, mission, values, `contact`, `stats`
- `services`: four entries with `subcategories[].items`; ids `audit-assurance`, `taxation`, `consulting`, `business-support` are used in URLs
- `portfolio`: entries by year with `items`
- `clients`, `industries`, `team`, `libraryResources`, `vacancies`. A client belongs to the industry whose `categories` include its `category`; the "Individuals" entry belongs to none and is not listed.

Only `clients`, `industries` and `libraryResources` are copied to MySQL, and only into empty tables.

## Endpoints
Handlers are in `server/routes/api.js` and `server/routes/content.js` (`/library`, `/clients`, `/industries`), mounted at `/api`. On Vercel the router is also mounted at the root.

| Method and path | Access | Source or effect |
| --- | --- | --- |
| `GET /firm`, `/services`, `/services/:id`, `/portfolio`, `/team`, `/vacancies` | Public | Seed data |
| `GET /clients`, `/industries` | Public | MySQL or JSON file; query `category` (clients), `search` |
| `GET /library` | Public | MySQL or JSON file; query `category`, `year`, `search` |
| `GET /status` | Public | Server and MySQL status, including host and database name |
| `POST /inquiries` | Public | Multipart, optional file field `attachment` |
| `POST /career/apply` | Public | Multipart, required file field `resume` |
| `POST /admin/login`, `POST /admin/logout`, `GET /admin/verify` | Open; token checked inside | In-memory sessions |
| `GET /admin/stats` | Admin | Counts |
| `GET /inquiries`, `PUT /inquiries/:id`, `DELETE /inquiries/:id` | Admin | `inquiries`; PUT sets status and notes |
| `GET /career/applications`, `PUT /career/applications/:id`, `DELETE /career/applications/:id` | Admin | `applications`; PUT sets status and notes |
| `POST /clients`, `PUT /clients/:id`, `DELETE /clients/:id` | Admin | Multipart, optional image field `logo`; a duplicate id returns 409 |
| `POST /industries`, `PUT /industries/:id`, `DELETE /industries/:id` | Admin | Multipart, optional image field `image`; `services` is one per line; DELETE returns 409 while it still has clients |
| `POST /library`, `PUT /library/:id`, `DELETE /library/:id` | Admin | Multipart with an optional file field `pdf`; `year` comes from `publishedDate` |

## Behavior without MySQL
- Public GETs return seed data; admin lists return empty arrays.
- `POST /inquiries` and `POST /career/apply` return success, but the record is lost.
- Library, client and industry changes are saved in `server/storage/<table>.json` (not in git). They do not move to MySQL if it is connected later. On Vercel they return 503.
- Inquiry and application PUT/DELETE return 400.

## Uploads
- multer saves to `server/uploads`, or the temp directory on Vercel, with a 15 MB limit and a sanitized, timestamped name.
- Files are public at `/uploads/<name>`. Deleting a record does not delete its file.
- Publication PDFs go to `server/uploads/library` (not in git), 25 MB limit, checked for a PDF header. Client logos (5 MB) and industry photos (8 MB) go to `server/uploads/clients` and `/industries`; JPG, PNG or WebP only. Replacing a file or deleting its record deletes the old file.

## Unused MongoDB code
`server/models/Inquiry.js` and `server/models/Application.js` define Mongoose models and JSON-file fallbacks that no route calls.
