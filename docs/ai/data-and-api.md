# Data and API

## MySQL tables
Defined in `createTables` in `server/config/mysql.js`. There are no foreign keys and no migrations; changing the code does not alter an existing table.

| Table | Key | Columns |
| --- | --- | --- |
| `inquiries` | `id` auto-increment | fullName, organization, email, phone, serviceRequired, message, attachment, status (`New`), notes, createdAt, updatedAt |
| `applications` | `id` auto-increment | fullName, email, phone, positionId, positionTitle, coverLetter, resumeUrl, status (`Submitted`), notes, appliedAt, updatedAt |
| `clients` | `id` slug | name, category, priority (`2nd`), logo, createdAt |
| `library_resources` | `id` string | title, category, year, format, size, description, downloadUrl, publishedDate, createdAt |

`applications.positionId` loosely refers to a vacancy `id` in seed data, or `general`. It is not enforced.

## Seed data
`server/data/seedData.js` exports:
- `firmInfo`: identity, mission, values, `contact`, `stats`
- `services`: four entries with `subcategories[].items`; ids `audit-assurance`, `taxation`, `consulting`, `business-support` are used in URLs
- `portfolio`: entries by year with `items`
- `clients`, `team`, `libraryResources`, `vacancies`

Only `clients` and `libraryResources` are copied to MySQL, and only into empty tables.

## Endpoints
All handlers are in `server/routes/api.js`, mounted at `/api`. On Vercel the router is also mounted at the root.

| Method and path | Access | Source or effect |
| --- | --- | --- |
| `GET /firm`, `/services`, `/services/:id`, `/portfolio`, `/team`, `/vacancies` | Public | Seed data |
| `GET /clients` | Public | MySQL or seed; query `category`, `search` |
| `GET /library` | Public | MySQL or seed; query `category`, `year`, `search` |
| `GET /status` | Public | Server and MySQL status, including host and database name |
| `POST /inquiries` | Public | Multipart, optional file field `attachment` |
| `POST /career/apply` | Public | Multipart, required file field `resume` |
| `POST /admin/login`, `POST /admin/logout`, `GET /admin/verify` | Open; token checked inside | In-memory sessions |
| `GET /admin/stats` | Admin | Counts |
| `GET /inquiries`, `PUT /inquiries/:id`, `DELETE /inquiries/:id` | Admin | `inquiries`; PUT sets status and notes |
| `GET /career/applications`, `PUT /career/applications/:id`, `DELETE /career/applications/:id` | Admin | `applications`; PUT sets status and notes |
| `POST /clients`, `DELETE /clients/:id` | Admin | `clients`; POST updates on a duplicate id |
| `POST /library`, `DELETE /library/:id` | Admin | `library_resources` |

## Behavior without MySQL
- Public GETs return seed data; admin lists return empty arrays.
- `POST /inquiries` and `POST /career/apply` return success, but the record is lost.
- Client and library POST/DELETE return success without changing anything.
- Inquiry and application PUT/DELETE return 400.

## Uploads
- multer saves to `server/uploads`, or the temp directory on Vercel, with a 15 MB limit and a sanitized, timestamped name.
- Files are public at `/uploads/<name>`. Deleting a record does not delete its file.

## Unused MongoDB code
`server/models/Inquiry.js` and `server/models/Application.js` define Mongoose models and JSON-file fallbacks that no route calls.
