import React from 'react';
import IndustriesSection from '../components/IndustriesSection';
import BackToTop from '../components/BackToTop';

export default function IndustriesPage({ industries, clients, loading }) {
  return (
    <div className="bg-white">
      <IndustriesSection industries={industries} clients={clients} loading={loading} />
      <BackToTop />
    </div>
  );
}
