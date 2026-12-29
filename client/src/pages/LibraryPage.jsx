import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PhotoHero from '../components/PhotoHero';
import LibrarySection from '../components/LibrarySection';
import BackToTop from '../components/BackToTop';
import { CATEGORIES } from '../components/insights';

export default function LibraryPage({ resources, loading }) {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const category = CATEGORIES.includes(requested) ? requested : 'All';

  return (
    <div className="bg-white">
      <PhotoHero
        title="Insights & Publications"
        subtitle="Tax updates, VAT checklists, regulatory guides and practical templates from our tax and advisory team."
        image="/home/hero-bookkeeping.webp"
      />
      <LibrarySection key={category} initialCategory={category} resources={resources} loading={loading} />
      <BackToTop />
    </div>
  );
}
