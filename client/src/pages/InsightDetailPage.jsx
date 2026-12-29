import React, { Suspense, lazy, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Link2, Mail, Printer } from 'lucide-react';
import BackToTop from '../components/BackToTop';
import FirmProfileBook from '../components/FirmProfileBook';
import NotFoundPage from './NotFoundPage';
import { formatDate, pdfUrlOf } from '../components/insights';

// Loaded only when needed: the PDF reader is a large download
const PdfBook = lazy(() => import('../components/PdfBook'));

const SHARE_BUTTON =
  'flex items-center justify-center w-[40px] h-[40px] rounded-full border border-brand text-[16px] font-bold text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer';

const RESOURCE_LINK =
  'mt-[16px] inline-flex items-center gap-[10px] text-[18px] text-slate-700 hover:text-brand transition-colors';

// Layout modelled on an rrh.com.bd/insights article. Sizes are in px because the root font size is 18px.
export default function InsightDetailPage({ resources, loading }) {
  const { resourceId } = useParams();
  const [copied, setCopied] = useState(false);
  const resource = resources.find((r) => r.id === resourceId);

  if (!resource) return loading ? <div className="min-h-screen bg-brand-dark"></div> : <NotFoundPage />;

  const pdfUrl = pdfUrlOf(resource);
  const url = encodeURIComponent(window.location.href);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      window.prompt('Copy this link', window.location.href);
    }
  };

  return (
    <div className="bg-white">
      <section className="text-white bg-[linear-gradient(180deg,var(--color-brand-dark)_0%,var(--color-brand)_45%,var(--color-brand-dark)_65%,var(--color-navy)_100%)]">
        <div className="home-container pt-[136px] lg:pt-[222px]">
          <div className="home-hero-rise max-w-[1060px]">
            <p className="inline-flex flex-wrap items-center gap-x-[10px] gap-y-[4px] rounded-[16px] bg-white/15 p-[4px] pr-[14px] text-[15px] leading-[22px]">
              <span className="rounded-full bg-white px-[12px] font-medium text-brand-dark">{resource.category}</span>
              <span className="font-medium">{formatDate(resource)}</span>
            </p>
            <h1 className="mt-[20px] font-medium text-[28px] leading-[1.25] sm:text-[36px] xl:text-[48px] xl:leading-[56px]">
              {resource.title}
            </h1>
          </div>
        </div>

        <div className="mt-[40px] lg:mt-[56px]">
          {/* PLACEHOLDER: the Firm Profile stands in until a PDF is uploaded in /admin */}
          {pdfUrl ? (
            <Suspense fallback={<div className="min-h-[420px]"></div>}>
              <PdfBook url={pdfUrl} title={resource.title} />
            </Suspense>
          ) : (
            <FirmProfileBook />
          )}
        </div>
      </section>

      <section className="home-container py-[56px] lg:py-[64px] xl:pb-[100px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_384px] gap-[40px] lg:gap-[64px] items-start">
        <div className="max-w-[760px]">
          <p className="text-[18px] leading-[1.6] text-slate-700">{resource.description}</p>
          <p className="mt-[20px] text-[18px] leading-[1.6] text-slate-700">
            This page is for general information only. For advice on your own situation, please{' '}
            <Link to="/contact" className="font-medium text-brand underline underline-offset-4">
              contact our team
            </Link>
            .
          </p>
          <Link to="/library" className="mt-[40px] inline-flex items-center gap-[8px] text-[16px] font-medium text-brand hover:underline underline-offset-4">
            <ArrowLeft className="w-[16px] h-[16px]" aria-hidden="true" />
            Back to Insights
          </Link>
        </div>

        <aside className="flex flex-col gap-[24px] print:hidden">
          <div className="rounded-[16px] border-t-4 border-brand bg-ice p-[28px]">
            <h2 className="text-[24px] font-medium !tracking-normal text-ink">{resource.category}</h2>
            <p className="mt-[4px] text-[18px] text-slate-600">Published: {formatDate(resource)}</p>
            <div className="mt-[20px] pt-[24px] border-t border-ice-strong flex flex-wrap gap-[10px]">
              <a className={SHARE_BUTTON} href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">in</a>
              <a className={SHARE_BUTTON} href={`https://twitter.com/intent/tweet?url=${url}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">X</a>
              <a className={SHARE_BUTTON} href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">f</a>
              <button type="button" className={SHARE_BUTTON} onClick={copyLink} aria-label="Copy link">
                <Link2 className="w-[18px] h-[18px]" />
              </button>
              <button type="button" className={SHARE_BUTTON} onClick={() => window.print()} aria-label="Print this page">
                <Printer className="w-[18px] h-[18px]" />
              </button>
            </div>
            <p className="text-[16px] text-brand-green" role="status">{copied && <span className="block mt-[12px]">Link copied</span>}</p>
          </div>

          <div className="rounded-[16px] border-t-4 border-brand bg-ice p-[28px]">
            <h2 className="text-[24px] font-medium !tracking-normal text-ink">Resource</h2>
            {pdfUrl ? (
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={RESOURCE_LINK}>
                <Download className="w-[20px] h-[20px] text-brand" aria-hidden="true" />
                Download PDF
              </a>
            ) : (
              <Link to="/contact" state={{ preSelectedService: `Document request: ${resource.title}` }} className={RESOURCE_LINK}>
                <Mail className="w-[20px] h-[20px] text-brand" aria-hidden="true" />
                Request document
              </Link>
            )}
          </div>
        </aside>
      </section>
      <BackToTop />
    </div>
  );
}
