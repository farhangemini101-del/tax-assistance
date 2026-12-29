import React from 'react';
import PhotoHero from '../components/PhotoHero';
import TopicInsightsSection from '../components/TopicInsightsSection';
import LibraryFAQSection from '../components/LibraryFAQSection';
import SROTrackerWidget from '../components/SROTrackerWidget';
import BackToTop from '../components/BackToTop';
import { TOPICS } from '../components/insights';

// topicId: 'tax' | 'regulatory'
export default function TopicInsightsPage({ topicId, resources, loading }) {
  const topic = TOPICS[topicId];

  return (
    <div className="bg-white">
      <PhotoHero title={topic.title} subtitle={topic.subtitle} image={topic.image} tall />
      <TopicInsightsSection topic={topic} resources={resources} loading={loading} />
      {topicId === 'tax' ? <LibraryFAQSection /> : <SROTrackerWidget />}
      <BackToTop />
    </div>
  );
}
