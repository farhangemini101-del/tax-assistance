// Turns firm-profile.html into the page images and PDF used by /firm-profile.
// From the repo root:
//   npm install --no-save puppeteer-core
//   node "Firm Profile/build.js"
// Set CHROME_PATH if Chrome is installed somewhere else. If the number of pages
// changes, update PAGE_COUNT in client/src/pages/FirmProfilePage.jsx.
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer-core');

const OUT = path.join(__dirname, '../client/public/booklet');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--allow-file-access-from-files'] // lets the canvas below read local photos
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.6 });
  await page.goto(pathToFileURL(path.join(__dirname, 'firm-profile.html')).href, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);

  const sections = await page.$$('.page');
  for (const [i, section] of sections.entries()) {
    // Report text that runs into the page number or off the page
    const bottom = await section.evaluate((el) => {
      const top = el.getBoundingClientRect().top;
      return Math.max(...[...el.querySelectorAll('p,li,h3,.card')].map((n) => n.getBoundingClientRect().bottom - top), 0);
    });
    if (bottom > 1060) console.warn(`Page ${i + 1} is too long (${Math.round(bottom)}px)`);
    await section.screenshot({
      path: path.join(OUT, `p${String(i + 1).padStart(2, '0')}.webp`),
      type: 'webp',
      quality: 82
    });
  }

  // Chrome stores WebP photos and CSS filters uncompressed in PDFs, so swap in
  // JPEGs at about twice their printed size first. Logos keep their transparency.
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll('img:not([src*="logo"])')) {
      const scale = Math.min(1, (2 * Math.max(img.offsetWidth / img.naturalWidth, img.offsetHeight / img.naturalHeight)));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext('2d');
      ctx.filter = getComputedStyle(img).filter;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.style.filter = 'none';
      img.src = canvas.toDataURL('image/jpeg', 0.8);
      await img.decode();
    }
  });
  await page.pdf({ path: path.join(OUT, 'rha-firm-profile.pdf'), printBackground: true, preferCSSPageSize: true });
  console.log(`${sections.length} pages written`);
  await browser.close();
})();
