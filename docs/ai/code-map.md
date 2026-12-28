# Code map

Client paths are relative to `client/src/`.

## Shell
| Feature | Files | Key symbols |
| --- | --- | --- |
| Routes, shared data, admin hotkeys | `App.jsx` | `App`, `AppContent`, `fetchInitialData` |
| Header, mega-menu, search, mobile drawer | `components/Navbar.jsx` | `NAV_ITEMS`, `SERVICE_CATEGORIES`, `ABOUT_DROPDOWN_LINKS`, `INSIGHTS_DROPDOWN_LINKS`, `SEARCHABLE_ITEMS`, `handleSearchSubmit` |
| Footer, link to `/admin` | `components/Footer.jsx` | `Footer` |
| Inner page banner | `components/PageHeader.jsx` | `PageHeader` |
| Floating compliance pill (hidden on `/`) | `components/StatutoryCommandWidget.jsx` | `StatutoryCommandWidget` |
| Scroll reset on navigation | `components/ScrollToTop.jsx` | `ScrollToTop` |

## Pages
| Route | Page | Main sections |
| --- | --- | --- |
| `/` | `pages/HomePage.jsx` | `Hero`; in the same file `WhoWeAre`, `Presence`, `NameDrum`, `ServiceCards`, `FocusTiles`; plus `LeadershipSection`, with content in `STATS`, `SECTORS`, `SERVICES`, `FOCUS_TILES` |
| `/about` | `pages/AboutPage.jsx` | Hero inline; `AboutSection` holds `Story`, `FeaturedPhoto`, `Leadership`, `ClosingBanner` |
| `/firm-profile` ("Who We Are" in the menu) | `pages/FirmProfilePage.jsx` | `Flipbook` (page turning by the `page-flip` package); page images and PDF in `client/public/booklet/`, built from `Firm Profile/firm-profile.html` by `Firm Profile/build.js` |
| `/services` | `pages/ServicesPage.jsx` | `ServicesSection` |
| `/services/:serviceId` | `pages/ServiceDetailPage.jsx` | Inline; an unknown id falls back to the first service |
| `/portfolio` | `pages/PortfolioPage.jsx` | `PortfolioSection` |
| `/clients` | `pages/ClientsPage.jsx` | `ClientsSection`, `ClientDetailModal` |
| `/team` | `pages/TeamPage.jsx` | `TeamHeaderCanvas`, `TeamSection` |
| `/library` | `pages/LibraryPage.jsx` | `LibrarySection`, `ResourcePreviewModal`, `SROTrackerWidget`, `LibraryFAQSection` |
| `/career` | `pages/CareerPage.jsx` | `CareerSection` |
| `/contact` | `pages/ContactPage.jsx` | `ContactSection` |
| `/admin` (`/cms` redirects) | `pages/AdminPage.jsx` | Self-contained CMS |
| anything else | `pages/NotFoundPage.jsx` | |

## Features
| Feature | Files | Key functions |
| --- | --- | --- |
| Contact inquiry | `components/ContactSection.jsx`, `server/routes/api.js` | `handleSubmit`, `POST /inquiries` |
| Job application and CV | `components/CareerSection.jsx`, `server/routes/api.js` | `handleOpenApply`, `handleSubmitApplication`, `POST /career/apply` |
| Team profile popup | `components/ProfileModal.jsx` | Used by `LeadershipSection` (home), `AboutSection` and `TeamSection` |
| Library download | `components/LibrarySection.jsx` | `handleDownload` only shows an alert; no file is delivered |
| Admin login | `pages/AdminPage.jsx`, `server/routes/api.js` | `handleLogin`, `handleLogout`, `getAuthHeaders`, `verifyAdminAuth` |
| Admin inquiries and applicants | `pages/AdminPage.jsx` | `fetchAllData`, `handleUpdateInquiryStatus`, `handleUpdateAppStatus`, `exportInquiriesCSV`, `exportApplicantsCSV` |
| Admin clients and library | `pages/AdminPage.jsx` | `handleAddClientSubmit`, `handleDeleteClient`, `handleAddResourceSubmit`, `handleDeleteResource` |
| Schema and seeding | `server/config/mysql.js` | `initMySQL`, `createTables`, `seedTables`, `getPool` |
| Site content | `server/data/seedData.js` | `firmInfo`, `services`, `portfolio`, `clients`, `team`, `libraryResources`, `vacancies` |

## Visual helpers
- `components/Hero.jsx`: `HERO_SLIDES`; the `home-progress` CSS animation controls slide timing
- `components/MotionReveal.jsx`: `useInView`, `MaskReveal`, `ZoomImage`, `LightSweep`, `SectionHeading`
- `components/VideoMotionBg.jsx`: animated backdrop, chosen by `variant`
- `components/RevealOnScroll.jsx`: scroll reveal with modes `up`, `left`, `blur`
- `components/BackToTop.jsx`: floating "Top" button on Home and About
- `components/TiltCard.jsx`: pointer tilt and glare
- `index.css`: `rrh-*` classes, `ice-section`, `animate-hero-enter`
