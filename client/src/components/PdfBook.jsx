import React, { useEffect, useState } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { FileText } from 'lucide-react';
import Flipbook from './Flipbook';

GlobalWorkerOptions.workerSrc = workerUrl;

const RENDER_WIDTH = 1200;
const BLANK_PAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='white'/%3E%3C/svg%3E";

async function drawPage(pdf, number) {
  const page = await pdf.getPage(number);
  const width = page.getViewport({ scale: 1 }).width;
  const viewport = page.getViewport({ scale: RENDER_WIDTH / width });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
  canvas.width = 0; // Frees the bitmap straight away
  page.cleanup();
  return URL.createObjectURL(blob);
}

// Shows any PDF as a page-turning book. Pages are drawn one after another in the background.
export default function PdfBook({ url, title }) {
  const [book, setBook] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const imageUrls = [];
    const task = getDocument({ url, isEvalSupported: false });

    const load = async () => {
      const pdf = await task.promise;
      const { width, height } = (await pdf.getPage(1)).getViewport({ scale: 1 });
      const ratio = width / height;

      const draws = [];
      const pages = Array.from({ length: pdf.numPages }, (_, i) => {
        const page = { src: BLANK_PAGE, alt: `${title}, page ${i + 1}` };
        page.loaded = new Promise((resolve) => {
          draws.push(async () => {
            const imageUrl = await drawPage(pdf, i + 1);
            imageUrls.push(imageUrl);
            page.src = imageUrl;
            resolve(imageUrl);
          });
        });
        return page;
      });
      // A two-page spread needs an even number of pages
      if (ratio <= 1 && pages.length > 1 && pages.length % 2) pages.push({ src: BLANK_PAGE, alt: '' });

      await draws[0]();
      if (cancelled) return;
      setBook({ pages, ratio, pageCount: pdf.numPages });
      for (const draw of draws.slice(1)) {
        if (cancelled) return;
        await draw().catch((err) => console.error('PDF page could not be drawn:', err));
      }
    };

    load().catch((err) => {
      if (cancelled) return;
      console.error('PDF could not be opened:', err);
      setFailed(true);
    });

    return () => {
      cancelled = true;
      task.destroy();
      imageUrls.forEach((imageUrl) => URL.revokeObjectURL(imageUrl));
    };
  }, [url, title]);

  if (book) return <Flipbook {...book} title={title} pdfUrl={url} pdfName={`${title}.pdf`} />;

  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-[16px] px-[16px] text-center text-[18px] text-white" role="status">
      <FileText className={`w-[40px] h-[40px] ${failed ? '' : 'animate-pulse'}`} strokeWidth={1.5} aria-hidden="true" />
      {failed ? (
        <>
          <p>The preview could not be shown.</p>
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center h-[50px] px-[28px] rounded-full bg-white text-[16px] font-medium text-brand">
            Open the PDF
          </a>
        </>
      ) : (
        <p>Opening document…</p>
      )}
    </div>
  );
}
