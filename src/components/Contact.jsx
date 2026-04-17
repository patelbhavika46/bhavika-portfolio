import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiMail, FiMapPin, FiGithub, FiLinkedin,
  FiSend, FiCheckCircle, FiMessageCircle,
} from 'react-icons/fi';
import { personalInfo, freelanceInfo } from '../data/portfolio';

// Budget / project type options for the form
const budgetOptions = [
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $5,000',
  '$5,000+',
  'Not sure yet',
];

const serviceOptions = [
  'API Development',
  'Bug Fixing / Troubleshooting',
  'Database Optimisation',
  'Admin Dashboard / CRM',
  'Other',
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({
    name: '', email: '', service: '', budget: '', message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    const subject = encodeURIComponent(`Freelance Enquiry — ${form.service || 'General'} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`);
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', service: '', budget: '', message: '' });
    }, 800);
  };

  const contactChannels = [
    {
      icon: <FiMail size={18} />,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      note: 'Fastest response',
    },
    {
      icon: <FiLinkedin size={18} />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/bhavika-patel',
      href: personalInfo.linkedin,
      note: 'Professional network',
    },
    {
      icon: <FiGithub size={18} />,
      label: 'GitHub',
      value: 'github.com/patelbhavika46',
      href: personalInfo.github,
      note: 'See my code',
    },
    ...(personalInfo.whatsapp ? [{
      icon: <FiMessageCircle size={18} />,
      label: 'WhatsApp',
      value: 'Chat directly',
      href: personalInfo.whatsapp,
      note: 'Quick questions',
    }] : []),
    {
      icon: <FiMapPin size={18} />,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      note: 'Available globally',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-white dark:bg-dark-900">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">let's work together</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Hire <span className="gradient-text">Me</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Describe your project and I'll get back to you within 24 hours with a clear
            plan and honest estimate. No fluff.
          </p>

          {/* Availability pill */}
          {freelanceInfo.available && (
            <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-accent-50 dark:bg-accent-900/20 border border-accent-200 dark:border-accent-700/40 text-accent-700 dark:text-accent-300 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              {freelanceInfo.availabilityText} · {freelanceInfo.responseTime}
            </div>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* ── Left column: contact info ───────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Intro card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 text-white">
              <p className="font-bold text-lg mb-2">Ready to start?</p>
              <p className="text-white/80 text-sm leading-relaxed">
                Most projects kick off within 48 hours of first contact. Fixed-price quotes
                available for well-scoped work. Hourly for open-ended engagements.
              </p>
              {freelanceInfo.pricingHint && (
                <p className="mt-3 text-white/60 text-xs font-mono">{freelanceInfo.pricingHint}</p>
              )}
            </div>

            {/* Contact channels */}
            <div className="space-y-2">
              {contactChannels.map(ch => (
                <div
                  key={ch.label}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 hover:border-primary-500/40 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex-shrink-0">
                    {ch.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 dark:text-gray-500">{ch.label}</p>
                    {ch.href ? (
                      <a
                        href={ch.href}
                        target={ch.href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors truncate block"
                      >
                        {ch.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{ch.value}</p>
                    )}
                  </div>
                  {ch.note && (
                    <span className="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0 hidden sm:block">
                      {ch.note}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right column: form ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} required placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} required placeholder="jane@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              {/* Service + Budget row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="service" value={form.service} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm"
                  >
                    <option value="">Select a service…</option>
                    {serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Budget Range
                  </label>
                  <select
                    name="budget" value={form.budget} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm"
                  >
                    <option value="">Select a range…</option>
                    {budgetOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Project Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  required rows={5}
                  placeholder="Describe the problem you're trying to solve, any deadlines, and your tech stack if known…"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm transition-all ${
                  status === 'sent'
                    ? 'bg-accent-500 text-white cursor-default'
                    : 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-xl hover:shadow-primary-500/30'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Sending…
                  </>
                ) : status === 'sent' ? (
                  <>
                    <FiCheckCircle size={16} />
                    Message sent — I'll reply within 24 hours!
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send My Project Brief
                  </>
                )}
              </motion.button>

              <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                Free 30-min consultation on all new enquiries · No commitment required
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
