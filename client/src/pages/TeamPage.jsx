import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import TeamSection from '../components/TeamSection';
import TeamHeaderCanvas from '../components/TeamHeaderCanvas';

export default function TeamPage({ team }) {
  const navigate = useNavigate();

  const handleBookConsultation = (note) => {
    navigate('/contact', { state: { preSelectedService: note } });
  };

  return (
    <div className="bg-white">
      <PageHeader
        title="Our Team & Senior Management"
        subtitle="Meet the Senior Management Team and Core Team of RHA Advisory & Co. (Tax Assistance · Tax & Advisory Services), dedicated to delivering clear, practical, and ethical advisory."
        badge="Executive Leadership & Core Team"
        breadcrumbs={[{ name: 'Our Team' }]}
        backgroundMedia={<TeamHeaderCanvas />}
      />

      <TeamSection
        team={team}
        onBookConsultation={handleBookConsultation}
      />
    </div>
  );
}
