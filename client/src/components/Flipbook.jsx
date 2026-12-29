import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageFlip } from 'page-flip';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
  ZoomIn
} from 'lucide-react';

const PAGE_HEIGHT = 1123;
const A4_RATIO = 794 / PAGE_HEIGHT;
const TURN_MS = 900;
const ZOOM_LEVELS = [1, 1.5, 2, 2.75];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function ControlButton({ label, icon: Icon, className = '', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex w-[40px] h-[40px] shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-brand-sky ${className}`}
      {...props}
    >
      <Icon className="w-[20px] h-[20px]" />
    </button>
  );
}

function ZoomDialog({ pages, visiblePages, ratio, title, onClose }) {
  const [current, setCurrent] = useState(visiblePages[0]);
  const [level, setLevel] = useState(0);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape to close, lock page scroll, and return focus afterwards
  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${title}, page ${current}`} className="fixed inset-0 z-[70] flex flex-col bg-night/95 text-white">
      <div className="shrink-0 flex items-center justify-between gap-[12px] h-[64px] px-[12px] sm:px-[24px]">
        <p className="hidden sm:block truncate text-[16px] font-medium">
          {title} <span className="text-white/70">· page {current}</span>
        </p>
        <div className="flex items-center gap-[4px] max-sm:w-full">
          {visiblePages.length > 1 &&
            visiblePages.map((number) => (
              <button
                key={number}
                type="button"
                aria-pressed={number === current}
                onClick={() => setCurrent(number)}
                className={`h-[36px] px-[14px] rounded-full text-[15px] font-medium cursor-pointer ${
                  number === current ? 'bg-white text-navy' : 'text-white hover:bg-white/15'
                }`}
              >
                p. {number}
              </button>
            ))}
          <ControlButton label="Zoom out" icon={Minus} disabled={level === 0} onClick={() => setLevel(level - 1)} />
          <ControlButton label="Zoom in" icon={Plus} disabled={level === ZOOM_LEVELS.length - 1} onClick={() => setLevel(level + 1)} />
          <ControlButton label="Reset zoom" icon={RotateCcw} disabled={level === 0} onClick={() => setLevel(0)} />
          <button
            ref={closeRef}
            type="button"
            aria-label="Close zoom"
            onClick={onClose}
            className="ml-auto sm:ml-[8px] inline-flex w-[40px] h-[40px] items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="w-[20px] h-[20px]" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-auto flex p-[12px]">
        <img
          src={pages[current - 1].src}
          alt={pages[current - 1].alt}
          className="m-auto max-w-none rounded-[3px]"
          style={{ width: `calc(min(100vw - 24px, (100dvh - 88px) * ${ratio}) * ${ZOOM_LEVELS[level]})` }}
        />
      </div>
    </div>,
    document.body
  );
}

// page-flip moves its elements around, so they are built outside React.
function buildPage({ src, alt, loaded }, index) {
  const page = document.createElement('div');
  page.className = 'overflow-hidden bg-ice';
  const img = document.createElement('img');
  img.src = src;
  // Uploaded PDFs are drawn page by page, so the real picture can arrive later
  loaded?.then((url) => {
    img.src = url;
  });
  img.alt = alt;
  img.draggable = false;
  img.className = 'w-full h-full object-cover select-none';
  // Shadow in the fold
  const fold = document.createElement('span');
  fold.className = `absolute inset-y-0 w-[7%] from-black/25 to-transparent pointer-events-none ${
    index % 2 === 0 ? 'left-0 bg-gradient-to-r' : 'right-0 bg-gradient-to-l'
  }`;
  page.append(img, fold);
  return page;
}

// Page-turning book: drag a page with the mouse, click it, swipe, or use the controls.
// The first page is the cover and the last is the back cover, so `pages` must have an
// even length (unless pages are wide) and keep the same identity between renders.
// `pageCount` leaves out a blank page added to make the length even. The book opens by itself when
// it comes into view. Small screens and wide pages show one page at a time.
export default function Flipbook({ pages, title, pdfUrl, pdfName, ratio = A4_RATIO, pageCount = pages.length }) {
  const smallScreen = useMediaQuery('(max-width: 767px)');
  const single = smallScreen || ratio > 1 || pages.length < 2;
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [page, setPage] = useState(1);
  const [turning, setTurning] = useState(false);
  const [closingTo, setClosingTo] = useState(null);
  const [zoomOpen, setZoomOpen] = useState(false);
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const bookRef = useRef(null);
  const pageRef = useRef(1);
  const openedRef = useRef(false);
  const total = pages.length;

  // `turned` counts sheets: one page each on small screens, front and back otherwise.
  const turned = single ? page - 1 : Math.floor(page / 2);
  const lastTurned = single ? total - 1 : total / 2;
  const visiblePages = single || page === 1 || turned === lastTurned ? [page] : [turned * 2, turned * 2 + 1];

  useEffect(() => {
    const host = document.createElement('div');
    stageRef.current.append(host);
    const book = new PageFlip(host, {
      width: Math.round(PAGE_HEIGHT * ratio),
      height: PAGE_HEIGHT,
      size: 'stretch',
      // One page is shown when the book is narrower than two minimum widths
      usePortrait: single,
      minWidth: single ? 2000 : 100,
      maxWidth: 4000,
      showCover: true,
      startPage: pageRef.current - 1,
      flippingTime: TURN_MS,
      maxShadowOpacity: 0.5,
      mobileScrollSupport: true
    });
    book.on('flip', ({ data }) => {
      pageRef.current = data + 1;
      setPage(data + 1);
      setClosingTo(null);
    });
    book.on('changeState', ({ data }) => setTurning(data === 'flipping' || data === 'user_fold'));
    book.loadFromHTML(pages.map(buildPage));
    // Loading sets minimum sizes on the host; the stage decides the size instead
    host.style.minWidth = '0';
    host.style.minHeight = '0';
    book.update();
    bookRef.current = book;

    return () => {
      bookRef.current = null;
      book.destroy();
      host.remove();
    };
  }, [pages, single, ratio]);

  const goTo = (target) => {
    const next = Math.min(Math.max(target, 0), lastTurned);
    const book = bookRef.current;
    if (!book || next === turned) return;
    openedRef.current = true;
    const index = single ? next : Math.max(next * 2 - 1, 0);
    if (reducedMotion) {
      book.turnToPage(index);
      return;
    }
    setClosingTo(next === 0 || next === lastTurned ? next : null);
    if (next === turned + 1) book.flipNext('bottom');
    else if (next === turned - 1) book.flipPrev('bottom');
    else book.flip(index, 'bottom');
  };
  const goToRef = useRef(goTo);
  useEffect(() => {
    goToRef.current = goTo;
  });

  // Open the cover once the book is in view
  useEffect(() => {
    if (single) return;
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        timer = setTimeout(() => {
          if (!openedRef.current && pageRef.current === 1) goToRef.current(1);
          observer.disconnect();
        }, 900);
      },
      { threshold: 0.35 }
    );
    observer.observe(stageRef.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [single]);

  useEffect(() => {
    if (zoomOpen) return;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select, [role="dialog"]')) return;
      if (e.key === 'ArrowRight') goToRef.current(turned + 1);
      if (e.key === 'ArrowLeft') goToRef.current(turned - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turned, zoomOpen]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else rootRef.current?.requestFullscreen();
  };

  // A closed book is centred; an open one, or one being opened, is centred on its spine.
  const restingAt = closingTo ?? (turning ? null : turned);
  const shift = single ? 0 : restingAt === 0 ? -25 : restingAt === lastTurned ? 25 : 0;
  const atStart = turned === 0;
  const atEnd = turned === lastTurned;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={title}
      className="group/book relative flex flex-col items-center justify-center w-full overflow-hidden px-[12px] [&:fullscreen]:bg-navy"
    >
      <div
        ref={stageRef}
        onPointerDown={() => {
          openedRef.current = true;
        }}
        className="relative cursor-grab active:cursor-grabbing transition-transform motion-reduce:transition-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]"
        style={{
          // Tall enough to fill the screen under the header, unless the width runs out first
          height: single
            ? `min(max(100svh - 170px, 420px), (100vw - 24px) / ${ratio})`
            : `min(max(100svh - 116px, 420px), (100vw - 48px) / ${2 * ratio})`,
          aspectRatio: single ? ratio : 2 * ratio,
          transform: `translateX(${shift}%)`,
          transitionDuration: `${TURN_MS}ms`
        }}
      ></div>

      {/* Over the book and shown on hover where a mouse is available; below it otherwise */}
      <div
        role="toolbar"
        aria-label="Flipbook controls"
        className={`z-30 flex items-center justify-between w-full max-w-[640px] h-[52px] px-[8px] sm:px-[12px] rounded-full border border-white/20 bg-night/70 backdrop-blur-md text-white transition-opacity duration-300 max-md:my-[14px] pointer-coarse:my-[14px] md:pointer-fine:absolute md:pointer-fine:bottom-[16px] md:pointer-fine:w-[calc(100%-24px)] ${
          atStart ? '' : 'md:pointer-fine:opacity-0 group-hover/book:opacity-100! focus-within:opacity-100!'
        }`}
      >
        <div className="flex items-center">
          <ControlButton label="First page" icon={ChevronsLeft} disabled={atStart} onClick={() => goTo(0)} className="max-sm:hidden" />
          <ControlButton label="Previous page" icon={ChevronLeft} disabled={atStart} onClick={() => goTo(turned - 1)} />
        </div>
        <p aria-live="polite" className="min-w-[52px] sm:min-w-[84px] text-center text-[15px] font-medium tabular-nums">
          {visiblePages.filter((number) => number <= pageCount).join('–') || pageCount} / {pageCount}
        </p>
        <div className="flex items-center">
          <ControlButton label="Next page" icon={ChevronRight} disabled={atEnd} onClick={() => goTo(turned + 1)} />
          <ControlButton label="Last page" icon={ChevronsRight} disabled={atEnd} onClick={() => goTo(lastTurned)} className="max-sm:hidden" />
          <span className="mx-[4px] h-[24px] w-px bg-white/20" aria-hidden="true"></span>
          <ControlButton
            label="Zoom page"
            icon={ZoomIn}
            onClick={async () => {
              // The dialog lives in <body>, which fullscreen would hide
              if (document.fullscreenElement) await document.exitFullscreen();
              setZoomOpen(true);
            }}
          />
          {document.fullscreenEnabled && (
            <ControlButton label="Full screen" icon={Maximize2} onClick={toggleFullscreen} />
          )}
          <a
            href={pdfUrl}
            download={pdfName}
            aria-label="Download PDF"
            className="ml-[4px] inline-flex items-center gap-[8px] h-[40px] px-[14px] rounded-full bg-brand-sky hover:bg-blue-300 text-[15px] font-semibold text-night transition-colors"
          >
            <Download className="w-[16px] h-[16px]" />
            <span className="max-sm:hidden">PDF</span>
          </a>
        </div>
      </div>

      {zoomOpen && (
        <ZoomDialog pages={pages} visiblePages={visiblePages} ratio={ratio} title={title} onClose={() => setZoomOpen(false)} />
      )}
    </div>
  );
}
