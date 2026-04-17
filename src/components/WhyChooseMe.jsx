import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiZap, FiShield, FiSearch, FiServer, FiMessageSquare, FiRepeat,
} from 'react-icons/fi';
import { whyChooseMe } from '../data/portfolio';

const iconMap = {
  zap:     <FiZap size={22} />,
  shield:  <FiShield size={22} />,
  search:  <FiSearch size={22} />,
  server:  <FiServer size={22} />,
  message: <FiMessageSquare size={22} />,
  repeat:  <FiRepeat size={22} />,
};

const gradients = [
  'from-primary-500 to-violet-500',
  'from-accent-500 to-teal-500',
  'from-orange-500 to-amber-500',
  'from-blue-500 to-cyan-500',
  'from-pink-500 to-rose-500',
  'from-purple-500 to-indigo-500',
];

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function WhyChooseMe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why-me" className="section-padding bg-white dark:bg-dark-900">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">why work with me</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Why <span className="gradient-text">Choose Me</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Hundreds of freelancers can write code. Here's what makes the difference.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChooseMe.map((item, i) => {
            const gradient = gradients[i % gradients.length];
            return (
              <motion.div
                key={item.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 hover:border-primary-500/40 dark:hover:border-primary-500/40 hover:shadow-xl hover:shadow-primary-500/8 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {iconMap[item.icon] ?? <FiZap size={22} />}
                </div>

                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 grid sm:grid-cols-3 gap-4"
        >
          {[
            { stat: '10+',  label: 'Years delivering production systems', icon: '🏆' },
            { stat: '100%', label: 'On-time project delivery rate',        icon: '⏱️' },
            { stat: '24h',  label: 'Average response to new enquiries',    icon: '⚡' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700">
              <span className="text-3xl">{item.icon}</span>
              <div>
                <p className="text-2xl font-extrabold gradient-text">{item.stat}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
