// Shared settings for the Insights pages (/library, /tax-insights, /regulatory-insights).

const CATEGORY_IMAGES = {
  'Tax Updates': '/home/service-tax.webp',
  'VAT Updates': '/home/sector-retail.webp',
  'Regulatory Updates': '/home/service-business.webp',
  'Templates & Resources': '/home/service-consulting.webp',
  'Articles & Insights': '/home/hero-global.webp',
  'Guides & Checklists': '/home/service-audit.webp'
};

export const CATEGORIES = Object.keys(CATEGORY_IMAGES);

// Which library categories appear on each topic page.
export const TOPICS = {
  tax: {
    title: 'Tax Insights',
    subtitle: 'Tax, VAT and transfer pricing updates for businesses in Bangladesh',
    heading: 'Tax publications',
    image: '/home/sector-banking.webp',
    categories: ['Tax Updates', 'VAT Updates', 'Articles & Insights']
  },
  regulatory: {
    title: 'Regulatory Insights',
    subtitle: 'Company filing, work permit and internal policy guidance to keep your organization compliant',
    heading: 'Regulatory publications',
    image: '/home/hero-advisory.webp',
    categories: ['Regulatory Updates', 'Guides & Checklists', 'Templates & Resources']
  }
};

export const imageFor = (resource) => CATEGORY_IMAGES[resource.category] || '/home/hero-audit.webp';

export const dateKey = (resource) => String(resource.publishedDate || resource.year || '').slice(0, 10);

// "2026-07-15" becomes "15 July 2026"; anything else falls back to the year.
export function formatDate(resource) {
  const match = dateKey(resource).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(resource.year || '');
  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export const byNewest = (a, b) => dateKey(b).localeCompare(dateKey(a));

export const yearsOf = (resources) => [...new Set(resources.map((r) => String(r.year)))].sort().reverse();

export function matchesSearch(resource, term) {
  const q = term.trim().toLowerCase();
  return [resource.title, resource.description, resource.category].some((text) => (text || '').toLowerCase().includes(q));
}

// Entries without an uploaded PDF hold "#" or nothing.
export const pdfUrlOf = (resource) => (resource.downloadUrl && resource.downloadUrl !== '#' ? resource.downloadUrl : null);
