import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiLocationMarker, HiCalendar } from 'react-icons/hi';
import { experiences } from '../data/portfolio';

const typeBadge = {
  Internship: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  'Part-time': 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
  Freelance:  'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  'Full-time': 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">my journey</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-500/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 hidden sm:flex">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-500/30"
                  >
                    <HiBriefcase className="text-white" size={22} />
                  </motion.div>
                </div>

                {/* Card */}
                <div className="group p-6 rounded-2xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all duration-300">
                  {/* Card header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeBadge[exp.type] || 'bg-gray-100 text-gray-600'}`}>
                      {exp.type}
                    </span>
                  </div>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <HiCalendar size={14} className="text-primary-400" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <HiLocationMarker size={14} className="text-primary-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-5">
                    {exp.description.map((point, pi) => (
                      <li key={pi} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-lg border border-primary-100 dark:border-primary-800/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
