import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiCode, FiAlertCircle, FiDatabase, FiLayout,
  FiClock, FiDollarSign, FiArrowRight,
} from 'react-icons/fi';
import { services, freelanceInfo } from '../data/portfolio';

// Map icon strings from data → React components
const iconComponents = {
  api:       <FiCode size={28} />,
  bug:       <FiAlertCircle size={28} />,
  database:  <FiDatabase size={28} />,
  dashboard: <FiLayout size={28} />,
};

// Per-service gradient accents
const cardAccents = [
  { border: 'hover:border-primary-500/60', glow: 'hover:shadow-primary-500/10', badge: 'bg-primary-500/15 text-primary-300', icon: 'from-primary-500 to-primary-400' },
  { border: 'hover:border-red-500/60',     glow: 'hover:shadow-red-500/10',     badge: 'bg-red-500/15 text-red-300',     icon: 'from-red-500 to-orange-400'    },
  { border: 'hover:border-orange-500/60',  glow: 'hover:shadow-orange-500/10',  badge: 'bg-orange-500/15 text-orange-300', icon: 'from-orange-500 to-amber-400' },
  { border: 'hover:border-accent-500/60',  glow: 'hover:shadow-accent-500/10',  badge: 'bg-accent-500/15 text-accent-300', icon: 'from-accent-500 to-teal-400'  },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="services" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">what I can do for you</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Focused backend expertise — not a generalist shop. Every engagement comes with
            clean code, documentation, and post-delivery support.
          </p>
          {freelanceInfo.pricingHint && (
            <p className="mt-3 text-sm font-semibold text-accent-500 dark:text-accent-400">
              {freelanceInfo.pricingHint} · Fixed-price or hourly
            </p>
          )}
        </motion.div>

        {/* ── Service cards ────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const accent = cardAccents[i % cardAccents.length];
            return (
              <motion.div
                key={service.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className={`group relative flex flex-col p-7 rounded-2xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 ${accent.border} shadow-sm hover:shadow-2xl ${accent.glow} transition-all duration-300`}
              >
                {/* Icon + price row */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${accent.icon} text-white shadow-lg`}>
                    {iconComponents[service.icon] ?? <FiCode size={28} />}
                  </div>
                  <div className="text-right">
                    {service.startingPrice && (
                      <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                        <FiDollarSign size={11} />
                        <span>from <strong className="text-gray-900 dark:text-white">{service.startingPrice}</strong></span>
                      </div>
                    )}
                    {service.deliveryTime && (
                      <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        <FiClock size={11} />
                        <span>{service.deliveryTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Title + tagline */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-semibold text-primary-500 dark:text-primary-400 mb-3">
                  {service.tagline}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Use cases */}
                <ul className="space-y-2 mb-5 flex-1">
                  {service.useCases.map((uc, ui) => (
                    <li key={ui} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {service.tech.map(t => (
                    <span
                      key={t}
                      className={`px-2.5 py-0.5 text-xs font-medium rounded-md ${accent.badge} border border-current/10`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:gap-3 transition-all"
                >
                  Start a Project <FiArrowRight size={15} />
                </button>

                {/* Subtle corner glow on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accent.icon} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 pointer-events-none`} />
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom CTA strip ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 text-center text-white"
        >
          <p className="text-lg font-bold mb-1">Not sure which service fits your needs?</p>
          <p className="text-white/75 text-sm mb-5">
            Describe your problem — I'll tell you exactly how I can help and give you a free estimate.
          </p>
          <button
            onClick={scrollToContact}
            className="px-7 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/90 transition-colors shadow-lg"
          >
            Get a Free Estimate
          </button>
        </motion.div>
      </div>
    </section>
  );
}
