import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Check,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { BRAND_INFO, FAQS } from '../data/chineContent';

interface ContactPageProps {
  initialService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService = 'Website Design & Development',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState('$15,000 – $30,000');
  const [timeline, setTimeline] = useState('Standard (6–8 weeks)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-8 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* Header */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="nexus-pill">
          <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>DIRECT EXECUTIVE CHANNEL · CHINE DIGITAL</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight max-w-3xl mx-auto">
          LET&apos;S DISCUSS YOUR NEXT DIGITAL LEAP.
        </h1>

        <div className="nexus-title-line" />

        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl mx-auto">
          Whether you require bespoke AI automation, an enterprise web application, or a high-velocity digital marketing engine, our team is ready to engineer your solution.
        </p>
      </section>

      {/* Main Form and Direct Contact Split */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channel Cards (5 cols) */}
          <div className="lg:col-span-5">
            <div className="nexus-card rounded-3xl p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-white font-['Outfit']">
                Direct Contact Information
              </h2>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#060A17]/70 border border-white/10">
                  <Mail className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-white">Direct Project Email</div>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-xs text-[#38BDF8] hover:underline font-mono break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                    <div className="text-[11px] text-[#8E9EB5] mt-0.5">
                      Monitored continuously with &lt;24hr response guarantee.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#060A17]/70 border border-white/10">
                  <Phone className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-white">Direct Line</div>
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-xs text-white hover:text-[#38BDF8] font-mono font-semibold"
                    >
                      {BRAND_INFO.phone}
                    </a>
                    <div className="text-[11px] text-[#8E9EB5] mt-0.5">
                      Dedicated enterprise triage desk.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#060A17]/70 border border-white/10">
                  <Clock className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-white">Operating Schedule</div>
                    <div className="text-xs text-[#8E9EB5]">{BRAND_INFO.hours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#060A17]/70 border border-white/10">
                  <MapPin className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-white">Headquarters &amp; Delivery</div>
                    <div className="text-xs text-[#8E9EB5]">{BRAND_INFO.hq}</div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#060A17]/70 border border-[#38BDF8]/20 flex items-center gap-3 text-xs text-[#8E9EB5]">
                <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0" />
                <span>All prospective client consultations are strictly protected under mutual NDA.</span>
              </div>
            </div>
          </div>

          {/* Comprehensive Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 nexus-card rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#0866FF]/20 border border-[#38BDF8] flex items-center justify-center text-[#38BDF8]">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-['Outfit']">
                  Enquiry Successfully Submitted!
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{name}</strong>. Your project specification has been logged in our enterprise dispatch system and queued for immediate review. A senior solutions architect will contact you at <span className="text-[#38BDF8]">{email}</span> within 24 hours.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#060A17] border border-white/20 text-xs font-semibold text-white hover:border-[#38BDF8] cursor-pointer"
                  >
                    Submit Another Scope
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white font-['Outfit']">
                    Project Specification Form
                  </h2>
                  <p className="text-xs text-[#8E9EB5]">
                    Fill out the parameters below to help us prepare a concrete, accurate proposal.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Henderson"
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white placeholder-[#8E9EB5]/60 focus:outline-none focus:border-[#38BDF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@organization.com"
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white placeholder-[#8E9EB5]/60 focus:outline-none focus:border-[#38BDF8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white placeholder-[#8E9EB5]/60 focus:outline-none focus:border-[#38BDF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Primary Service Required *
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white focus:outline-none focus:border-[#38BDF8]"
                    >
                      <option>AI &amp; Software Solutions</option>
                      <option>Digital Marketing</option>
                      <option>E-commerce Solutions</option>
                      <option>Website Design &amp; Development</option>
                      <option>Website Support &amp; Maintenance</option>
                      <option>Comprehensive Digital Transformation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white focus:outline-none focus:border-[#38BDF8]"
                    >
                      <option>$5,000 – $15,000</option>
                      <option>$15,000 – $30,000</option>
                      <option>$30,000 – $75,000</option>
                      <option>$75,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white focus:outline-none focus:border-[#38BDF8]"
                    >
                      <option>Urgent (&lt; 4 weeks)</option>
                      <option>Standard (6–8 weeks)</option>
                      <option>Long-Term (3+ months)</option>
                      <option>Ongoing SLA Retainer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white mb-1.5">
                    Project Details, Requirements &amp; Goals *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context on your current platform, business objectives, technical constraints, or deliverables..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#060A17] border border-white/15 text-white placeholder-[#8E9EB5]/60 focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0866FF]/30 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Project Scope for Review</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (1-column) */}
      <section id="contact-faqs" className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Timelines &amp; Governance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions About Working With CHINE DIGITAL
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] pt-1">
            Clear expectations on timelines, intellectual property, and communication.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#0D162C] border-[#38BDF8]/50'
                    : 'bg-[#0D162C]/50 border-white/5 hover:border-[#38BDF8]/30'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'text-[#38BDF8] rotate-180' : 'text-[#8E9EB5]'
                    }`}
                  />
                </button>
                <div
                  className={
                    isOpen
                      ? 'px-6 pb-5 pt-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed border-t border-white/10'
                      : 'hidden'
                  }
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
