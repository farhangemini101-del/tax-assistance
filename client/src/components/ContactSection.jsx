import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageSquare,
  Paperclip,
  CheckCircle2,
  AlertCircle,
  Building,
  Globe
} from 'lucide-react';

export default function ContactSection({ preSelectedService = '' }) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceRequired, setServiceRequired] = useState('Direct Tax - Corporate');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (preSelectedService) {
      setServiceRequired(preSelectedService);
    }
  }, [preSelectedService]);

  const serviceOptions = [
    'Audit Support & Statutory Audit Report Coordination',
    'Direct Tax - Corporate',
    'Direct Tax - Personal',
    'Indirect Tax - VAT',
    'U.S. Corporation Income Tax Return',
    'U.S. Based Bookkeeping',
    'UK-based accounting and bookkeeping',
    'Corporation Tax Returns - CT 600 Return',
    'Consulting & Accounting Services',
    'Business Support - RJSC Incorporations',
    'Business Support - BIDA Consultancy',
    'Licenses & Government Registrations',
    'General Tax Advisory & Other'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append('fullName', fullName);
      formData.append('organization', organization);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('serviceRequired', serviceRequired);
      formData.append('message', message);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();

      if (data.success) {
        setFeedback({
          type: 'success',
          message: data.message || 'Thank you! Your inquiry has been submitted successfully.'
        });
        setFullName('');
        setOrganization('');
        setEmail('');
        setPhone('');
        setMessage('');
        setAttachment(null);
      } else {
        setFeedback({
          type: 'error',
          message: data.message || 'Failed to submit inquiry.'
        });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message: 'Network error submitting inquiry: ' + err.message
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Office Details & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ice-section rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-xs">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200/80">
                Principal Office
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Firm &amp; Address</h3>
                    <p className="text-base font-bold text-slate-900 mt-1">
                      RHA Advisory &amp; Co.
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      Tax Assistance · Tax &amp; Advisory Services
                    </p>
                    <p className="text-base text-slate-700 mt-1 leading-relaxed">
                      Level 3, Ventura Iconia, Holding 37, Road No. 11, Dhaka 1213, Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Direct Telephone</h3>
                    <a href="tel:+8801767690408" className="text-lg whitespace-nowrap font-bold text-slate-900 hover:text-brand mt-1 block">
                      +880 1767-690408
                    </a>
                    <span className="text-sm text-slate-600">Sunday – Thursday (9:00 AM – 6:30 PM)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Email Addresses</h3>
                    <a href="mailto:info@rha-advisory.com" className="text-[13.5px] min-[360px]:text-[15px] min-[400px]:text-base whitespace-nowrap font-bold text-slate-900 hover:text-brand mt-1 py-1 block">
                      info@rha-advisory.com
                    </a>
                    <a href="mailto:mehedi@rha-advisory.com" className="text-[13.5px] min-[360px]:text-[15px] min-[400px]:text-base whitespace-nowrap font-bold text-slate-900 hover:text-brand py-1 block">
                      mehedi@rha-advisory.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand uppercase tracking-wider">Website</h3>
                    <a href="https://rha-advisory.com" className="text-base font-bold text-slate-900 hover:text-brand mt-1 block">
                      rha-advisory.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="mt-7 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://wa.me/8801767690408?text=Hello,%20I%20would%20like%20to%20consult%20with%20RHA%20Advisory%20%26%20Co."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Ventura+Iconia+Road+11+Dhaka+1213+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-full bg-white hover:bg-slate-50 text-brand text-sm font-semibold flex items-center justify-center gap-2 border border-slate-300 transition"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open Maps</span>
                </a>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xs h-64 bg-slate-100">
              <iframe
                title="RHA Advisory & Co. Office Location - Ventura Iconia Dhaka"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.1039868772987!2d90.40375681536254!3d23.790013593450916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70c5ff23b2b%3A0x6b4cf84f09e3e3b5!2sRoad%2011%2C%20Dhaka%201213%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1690000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-bold text-brand uppercase tracking-wider">
                  Direct Advisory Request
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  Submit An Inquiry
                </h2>
                <p className="text-base text-slate-600 mt-1">
                  Fill in your details below and our partners will review your request and respond promptly.
                </p>
              </div>

              {feedback && (
                <div
                  className={`p-4 rounded-2xl text-base mb-6 flex items-start gap-2.5 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{feedback.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Mehedi Hasan"
                      className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Organization / Company Name
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Acme Holdings Ltd."
                      className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@company.com"
                      className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXXXXXXXX"
                      className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Service Required *
                  </label>
                  <select
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50 text-slate-900"
                  >
                    {/* Topics passed in from other pages may not be in the list */}
                    {[...new Set([preSelectedService, ...serviceOptions])].filter(Boolean).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Your Message / Requirements Summary *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your organization's specific requirements, timeline, and challenges..."
                    className="w-full px-4 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:border-brand bg-slate-50/50"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Attach Relevant Document (Optional)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-5 py-2.5 rounded-full bg-ice hover:bg-sky-100 text-brand text-sm font-semibold border border-brand/20 flex items-center gap-2 transition">
                      <Paperclip className="w-4 h-4" />
                      <span>{attachment ? attachment.name : 'Choose File'}</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => setAttachment(e.target.files[0])}
                      />
                    </label>
                    {attachment && (
                      <button
                        type="button"
                        onClick={() => setAttachment(null)}
                        className="text-sm text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-brand hover:bg-brand-dark text-white font-bold text-base rounded-full shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                  </button>
                </div>

                <p className="text-sm text-center text-slate-500">
                  We guarantee complete confidentiality and adherence to Dhaka Taxes Bar Association ethics.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
