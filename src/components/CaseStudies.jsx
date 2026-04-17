import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronUp, FiArrowRight } from 'react-icons/fi';
import { caseStudies, testimonials } from '../data/portfolio';

// Tag colour map
const tagColors = {
  orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
  green:  'bg-green-100  dark:bg-green-900/30  text-green-700  dark:text-green-300',
  red:    'bg-red-100    dark:bg-red-900/30    text-red-700    dark:text-red-300',
  blue:   'bg-blue-100   dark:bg-blue-900/30   text-blue-700   dark:text-blue-300',
};

const metricBg = [
  'bg-primary-50  dark:bg-primary-900/20 text-primary-700 dark:text-primary-300',
  'bg-accent-50   dark:bg-accent-900/20  text-accent-700  dark:text-accent-300',
  'bg-orange-50   dark:bg-orange-900/20  text-orange-700  dark:text-orange-300',
  'bg-purple-50   dark:bg-purple-900/20  text-purple-700  dark:text-purple-300',
];

const Stars = ({ count = 5 }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

function CaseCard({ study, i, inView }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: i * 0.13 }}
      className="rounded-2xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 hover:border-primary-500/40 dark:hover:border-primary-500/40 shadow-sm hover:shadow-xl hover:shadow-primary-500/8 transition-all duration-300 overflow-hidden"
    >
      {/* Card header */}
      <div className="p-6 pb-0">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${tagColors[study.tagColor] || tagColors.blue}`}>
            {study.tag}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {study.industry} · {study.duration}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 leading-tight">
          {study.title}
        </h3>
        <p className="text-xs text-primary-500 dark:text-primary-400 font-medium mb-4">
          {study.client}
        </p>

        {/* Results metrics */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {study.results.map((r, ri) => (
            <div key={ri} className={`rounded-xl px-3 py-2.5 ${metricBg[ri % metricBg.length]}`}>
              <p className="text-xl font-extrabold leading-none">{r.metric}</p>
              <p className="text-xs opacity-75 mt-0.5 leading-snug">{r.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Expandable detail */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-2 space-y-4">
              {/* Problem */}
              <div>
                <p className="text-xs font-bold text-red-500 dark:text-red-400 uppercase tracking-wider mb-1">
                  The Problem
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {study.problem}
                </p>
              </div>
              {/* Solution */}
              <div>
                <p className="text-xs font-bold text-accent-500 dark:text-accent-400 uppercase tracking-wider mb-1">
                  The Solution
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {study.solution}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-gray-50 dark:border-dark-600 mt-2">
        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {study.tech.slice(0, 3).map(t => (
            <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-400">
              {t}
            </span>
          ))}
          {study.tech.length > 3 && (
            <span className="px-2 py-0.5 text-xs rounded-md bg-gray-100 dark:bg-dark-600 text-gray-400">
              +{study.tech.length - 3}
            </span>
          )}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-1 text-xs font-medium text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
        >
          {expanded ? (
            <><FiChevronUp size={14} /> Less</>
          ) : (
            <><FiChevronDown size={14} /> Details</>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="case-studies" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">results that speak</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Case <span className="gradient-text">Studies</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Real problems. Real solutions. Measurable results. Click "Details" on any card to see
            the full problem and solution.
          </p>
        </motion.div>

        {/* Case study cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {caseStudies.map((study, i) => (
            <CaseCard key={study.id} study={study} i={i} inView={inView} />
          ))}
        </div>

        {/* Testimonials */}
        {testimonials.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mb-10"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                What Clients <span className="gradient-text">Say</span>
              </h3>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-5 mb-14">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
                  className="p-5 rounded-2xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 hover:border-primary-500/40 transition-all"
                >
                  <Stars count={t.rating} />
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic">
                    "{t.text}"
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    {/* Avatar placeholder */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all"
          >
            Start Your Project <FiArrowRight size={18} />
          </button>
          <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
            Free 30-min consultation · No commitment
          </p>
        </motion.div>
      </div>
    </section>
  );
}
