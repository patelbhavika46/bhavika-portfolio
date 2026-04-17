import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-6xl mx-auto"
      >
        {/* Section header */}
        <motion.div variants={fadeUp} className="text-center mb-16">
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">get to know me</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Avatar / illustration side */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 blur-2xl opacity-30 scale-110 animate-pulse-slow" />
              {/* Avatar circle */}
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 p-1">
                <div className="w-full h-full rounded-full bg-gray-100 dark:bg-dark-700 flex items-center justify-center overflow-hidden">
                  {/* Placeholder initials — replace with <img src="/avatar.jpg" /> if you have a photo */}
                  <span className="text-6xl lg:text-8xl font-bold gradient-text select-none">
                    {personalInfo.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 bg-white dark:bg-dark-600 rounded-xl px-4 py-2 shadow-xl border border-gray-100 dark:border-dark-500"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">Based in</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{personalInfo.location}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div variants={stagger} className="space-y-6">
            <motion.h3 variants={fadeUp} className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
              Building scalable systems with{' '}
              <span className="gradient-text">10+ years of ownership</span>
            </motion.h3>

            <motion.div variants={fadeUp} className="space-y-4">
              {personalInfo.bio.trim().split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 pt-2">
              {personalInfo.highlights.map(stat => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 shadow-sm"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              {[
                { href: personalInfo.github,   icon: <FiGithub size={18} />,   label: 'GitHub'   },
                { href: personalInfo.linkedin, icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
                { href: `mailto:${personalInfo.email}`, icon: <FiMail size={18} />, label: 'Email' },
              ].filter(s => s.href).map(social => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="p-2.5 rounded-lg bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
