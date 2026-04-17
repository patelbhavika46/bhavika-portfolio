import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5,
  SiNodedotjs, SiAngular,
  SiPhp, SiLaravel, SiSymfony,
  SiSpring,
  SiMysql, SiPostgresql, SiRedis, SiMongodb,
  SiApachekafka, SiRabbitmq,
  SiDocker, SiLinux, SiJenkins, SiGithubactions,
  SiGit,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { skills } from '../data/portfolio';

// ── Icon map — skill name → icon element ─────────────────────────────────────
const iconMap = {
  // Backend
  'PHP':               <SiPhp />,
  'Laravel':           <SiLaravel />,
  'Java':              <FaJava />,
  'Spring Boot':       <SiSpring />,
  'Symfony':           <SiSymfony />,
  'REST APIs':         <SiGit />,       // generic API icon fallback
  'Microservices':     <SiDocker />,    // microservices ≈ containers
  'System Design':     <SiGit />,

  // Cloud & DevOps
  'AWS':               <FaAws />,
  'Docker':            <SiDocker />,
  'Linux':             <SiLinux />,
  'CI/CD · Jenkins':   <SiJenkins />,
  'GitHub Actions':    <SiGithubactions />,

  // Database
  'MySQL':             <SiMysql />,
  'PostgreSQL':        <SiPostgresql />,
  'Redis':             <SiRedis />,
  'MongoDB':           <SiMongodb />,

  // Messaging
  'Apache Kafka':      <SiApachekafka />,
  'RabbitMQ':          <SiRabbitmq />,
  'WebSockets':        <SiNodedotjs />,

  // Frontend
  'React.js':          <SiReact />,
  'TypeScript':        <SiTypescript />,
  'JavaScript':        <SiJavascript />,
  'Angular':           <SiAngular />,
  'Node.js':           <SiNodedotjs />,
  'HTML5 / CSS3':      <SiHtml5 />,
};

// ── Gradient per category ─────────────────────────────────────────────────────
const categoryColors = {
  'Backend':        'from-green-500 to-emerald-500',
  'Cloud & DevOps': 'from-orange-500 to-amber-500',
  'Database':       'from-blue-500 to-cyan-500',
  'Messaging':      'from-purple-500 to-violet-500',
  'Frontend':       'from-pink-500 to-rose-500',
};

// Derive filter buttons dynamically from the data (preserves order of first appearance)
const buildCategories = (skills) => {
  const seen = new Set();
  const cats = ['All'];
  for (const s of skills) {
    if (!seen.has(s.category)) { seen.add(s.category); cats.push(s.category); }
  }
  return cats;
};

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = buildCategories(skills);
  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-900">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-mono text-primary-500 dark:text-primary-400 mb-2">what I work with</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            10+ years across backend platforms, cloud infrastructure, and distributed systems.
          </p>
        </motion.div>

        {/* Category filter — auto-generated from data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => {
            const gradient = categoryColors[skill.category] || 'from-primary-500 to-accent-500';
            return (
              <motion.div
                key={skill.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                layout
                className="group p-5 rounded-2xl bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  {/* Icon */}
                  <div className={`text-2xl bg-gradient-to-br ${gradient} bg-clip-text text-transparent`}>
                    {iconMap[skill.name] ?? (
                      <span className="text-lg font-bold">{skill.name[0]}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {skill.name}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{skill.category}</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-primary-500 dark:text-primary-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Animated progress bar */}
                <div className="h-1.5 bg-gray-200 dark:bg-dark-600 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.04 + 0.3, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${gradient} relative`}
                  >
                    <span className="absolute inset-0 progress-shimmer" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
