# Code map

Client paths are relative to `client/src/`.

## Shell
| Feature | Files | Key symbols |
| --- | --- | --- |
| Routes, shared data, admin hotkeys | `App.jsx` | `App`, `AppContent`, `fetchInitialData` |
| Header, mega-menu, search, mobile drawer | `components/Navbar.jsx` | `NAV_ITEMS`, `SERVICE_CATEGORIES` (from `serviceCatalog.js`), `ABOUT_DROPDOWN_LINKS`, `INSIGHTS_DROPDOWN_LINKS`, `SEARCHABLE_ITEMS`, `handleSearchSubmit` |
| Footer, link to `/admin` | `components/Footer.jsx` | `Footer` |
| Inner page banner | `components/PageHeader.jsx` | `PageHeader` |
| Floating compliance pill (hidden on `/`) | `components/StatutoryCommandWidget.jsx` | `StatutoryCommandWidget` |
| Scroll reset on navigation | `components/ScrollToTop.jsx` | `ScrollToTop` |

## Pages
| Route | Page | Main sections |
| --- | --- | --- |
| `/` | `pages/HomePage.jsx` | `Hero`; in the same file `WhoWeAre`, `Presence`, `NameDrum`, `ServiceCards`, `FocusTiles`; plus `LeadershipSection`, with content in `STATS`, `SECTORS`, `SERVICES`, `FOCUS_TILES` |
| `/about` | `pages/AboutPage.jsx` | Hero inline; `AboutSection` holds `Story`, `FeaturedPhoto`, `Leadership`, `ClosingBanner` |
| `/firm-profile` ("Who We Are" and "Firm Profile" in the menu; `/portfolio` redirects here) | `pages/FirmProfilePage.jsx` | `FirmProfileBook`, `Flipbook` (page turning by the `page-flip` package); page images and PDF in `client/public/booklet/`, built from `Firm Profile/firm-profile.html` by `Firm Profile/build.js` |
| `/services` | `pages/ServicesPage.jsx` | `ServicesSection` |
| `/services/:serviceId` | `pages/ServiceCategoryPage.jsx` | `PhotoHero`, `ServiceTile`, `ServiceCta` (`components/ServiceBlocks.jsx`); an unknown id goes to `/services` |
| `/services/:serviceId/:slug` | `pages/ServiceDetailPage.jsx` | `CardHero`, `Offers`, `RelatedServices`; all service text in `components/serviceCatalog.js` |
| `/clients` ("Industries") | `pages/IndustriesPage.jsx` | `IndustryStreet` (hero; drawings in `BUILDINGS` keyed by industry id, `OFFICE` for new ones); `IndustriesSection`: `IndustryPanel`, `PersonalTax` |
| `/team` | `pages/TeamPage.jsx` | `TeamHeaderCanvas`, `TeamSection` |
| `/library` ("Insights") | `pages/LibraryPage.jsx` | `PhotoHero`, `LibrarySection`; `?category=` presets the filter |
| `/tax-insights`, `/regulatory-insights` | `pages/TopicInsightsPage.jsx` | `PhotoHero`, `TopicInsightsSection`; then `LibraryFAQSection` (tax) or `SROTrackerWidget` (regulatory) |
| `/library/:resourceId` | `pages/InsightDetailPage.jsx` | `PdfBook` for an uploaded PDF, otherwise `FirmProfileBook` as a placeholder |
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
| Insights topics, card photos, dates | `components/insights.js` | `TOPICS`, `CATEGORY_IMAGES`, `formatDate` |
| Filter dropdowns, search, empty state | `components/FilterControls.jsx` | `PillSelect`, `PillSearch`, `EmptyState` |
| PDF viewer | `components/PdfBook.jsx`, `components/Flipbook.jsx` | Draws any PDF in the browser with `pdfjs-dist`; wide pages show one at a time |
| Admin login | `pages/AdminPage.jsx`, `server/routes/api.js` | `handleLogin`, `handleLogout`, `getAuthHeaders`, `verifyAdminAuth` |
| Admin inquiries and applicants | `pages/AdminPage.jsx` | `fetchAllData`, `handleUpdateInquiryStatus`, `handleUpdateAppStatus`, `exportInquiriesCSV`, `exportApplicantsCSV` |
| Admin industries and clients | `components/IndustriesManager.jsx` | `IndustryForm`, `ClientForm` |
| Admin tax and regulatory PDFs | `components/InsightsManager.jsx` | `PublicationForm`, `uploadPdf` |
| Shared by both admin panels | `components/adminKit.js` | `useAdminSend`, `readForm`, file limits |
| Publications, clients, industries: endpoints, storage, uploads | `server/routes/content.js`, `server/data/stores.js`, `server/data/createStore.js`, `server/routes/uploads.js` | `RESOURCES`, `createStore`, `createUpload` |
| Schema and seeding | `server/config/mysql.js` | `initMySQL`, `createTables`, `seedTables`, `getPool` |
| Site content | `server/data/seedData.js` | `firmInfo`, `services`, `portfolio`, `clients`, `industries`, `team`, `libraryResources`, `vacancies` |

## Visual helpers
- `components/Hero.jsx`: `HERO_SLIDES`; the `home-progress` CSS animation controls slide timing
- `components/MotionReveal.jsx`: `useInView`, `MaskReveal`, `ZoomImage`, `LightSweep`, `SectionHeading`
- `components/VideoMotionBg.jsx`: animated backdrop, chosen by `variant`
- `components/RevealOnScroll.jsx`: scroll reveal with modes `up`, `left`, `blur`
- `components/BackToTop.jsx`: floating "Top" button on Home and About
- `components/TiltCard.jsx`: pointer tilt and glare
- `index.css`: `rrh-*` classes, `ice-section`, `animate-hero-enter`
