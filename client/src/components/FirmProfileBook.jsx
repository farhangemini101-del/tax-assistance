import React from 'react';
import Flipbook from './Flipbook';

// Images and PDF are generated from "Firm Profile/firm-profile.html" by its build.js.
const PAGE_COUNT = 16;
const PAGES = Array.from({ length: PAGE_COUNT }, (_, i) => ({
  src: `/booklet/p${String(i + 1).padStart(2, '0')}.webp`,
  alt: i === 0 ? 'RHA Advisory & Co. Firm Profile, cover' : `Firm Profile, page ${i + 1}`
}));

export default function FirmProfileBook() {
  return (
    <Flipbook
      pages={PAGES}
      title="RHA Advisory & Co. Firm Profile"
      pdfUrl="/booklet/rha-firm-profile.pdf"
      pdfName="RHA Advisory - Firm Profile.pdf"
    />
  );
}
