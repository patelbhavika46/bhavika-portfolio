import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

const navLinks = [
  { label: 'Services',     href: '#services'     },
  { label: 'Why Me',       href: '#why-me'       },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Skills',       href: '#skills'       },
  { label: 'Hire Me',      href: '#contact'      },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-gray-900 dark:bg-dark-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                B
              </div>
              <span className="font-bold text-white">{personalInfo.name}</span>
            </div>
            <p className="text-sm leading-relaxed">
              {personalInfo.tagline} · Freelance backend expert for hire.
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-accent-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-400" />
              </span>
              Open for Freelance
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Connect</h4>
            <div className="flex gap-3">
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
                  whileHover={{ y: -3 }}
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-primary-500/20 hover:text-primary-400 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <FiHeart className="text-red-400" size={12} /> using React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
