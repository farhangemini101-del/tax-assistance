import React from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  const location = useLocation();
  const preSelectedService = location.state?.preSelectedService || '';

  return (
    <div className="bg-white">
      <PageHeader
        title="Contact RHA Advisory & Co."
        subtitle="Tax Assistance · Tax & Advisory Services (rha-advisory.com). Reach out for Bangladesh corporate & personal tax, U.S. & UK bookkeeping and corporate tax, statutory audit report coordination, or business support."
        badge="Connect With Advisors"
        breadcrumbs={[{ name: 'Contact Us' }]}
        bgVariant="particles"
      />

      <ContactSection preSelectedService={preSelectedService} />
    </div>
  );
}
