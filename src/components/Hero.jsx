import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiZap } from 'react-icons/fi';
import { personalInfo, freelanceInfo } from '../data/portfolio';

const buildSequence = (lines) => lines.flatMap(l => [l, 2200]);

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      {/* Decorative blobs */}
      <div className="orb w-[500px] h-[500px] bg-primary-600 -top-32 -left-32" style={{ animationDelay: '0s' }} />
      <div className="orb w-96 h-96 bg-accent-500 bottom-0 -right-20" style={{ animationDelay: '3s' }} />
      <div className="orb w-72 h-72 bg-purple-600 top-1/3 right-1/4" style={{ animationDelay: '1.5s' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjA1Ii8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* ── Availability badge ─────────────────────────────── */}
        {freelanceInfo.available && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass text-sm font-medium text-white/90 mb-8 border border-accent-400/30"
          >
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-400" />
              </span>
              {freelanceInfo.availabilityText}
            </span>
            <span className="w-px h-4 bg-white/20" />
            <span className="flex items-center gap-1 text-white/60">
              <FiZap size={12} className="text-accent-400" />
              {freelanceInfo.responseTime}
            </span>
          </motion.div>
        )}

        {/* ── Main headline (type animation) ───────────────── */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-extrabold text-white mb-3 leading-tight"
        >
          <TypeAnimation
            sequence={buildSequence(freelanceInfo.headline)}
            wrapper="span"
            cursor={true}
            repeat={Infinity}
            style={{ display: 'inline-block' }}
          />
        </motion.h1>

        {/* ── Name tag ─────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl font-mono text-primary-300 mb-5"
        >
          — {personalInfo.name} · {personalInfo.tagline}
        </motion.p>

        {/* ── Subline ──────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-white/55 mb-10 leading-relaxed"
        >
          {freelanceInfo.heroSubline}
        </motion.p>

        {/* ── CTA Buttons ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          {/* Primary CTA */}
          <motion.button
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(16,185,129,0.45)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-gradient-to-r from-accent-600 to-accent-500 text-white font-bold text-base rounded-xl shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 transition-all"
          >
            Hire Me →
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={() => scrollTo('case-studies')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 glass text-white font-semibold text-base rounded-xl hover:bg-white/20 transition-colors border border-white/20"
          >
            View Work
          </motion.button>
        </motion.div>

        {/* ── Trust stats bar ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-12"
        >
          {freelanceInfo.trustStats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold gradient-text">{stat.value}</p>
              <p className="text-xs text-white/50 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* ── Social icons ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex items-center justify-center gap-4 mb-14"
        >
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
              className="p-3 glass rounded-xl text-white/60 hover:text-white transition-colors"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* ── Scroll indicator ─────────────────────────────── */}
        <motion.button
          onClick={() => scrollTo('services')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 1.2 }, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
          className="text-white/30 hover:text-white/70 transition-colors"
          aria-label="Scroll to services"
        >
          <FiArrowDown size={24} />
        </motion.button>
      </div>
    </section>
  );
}
