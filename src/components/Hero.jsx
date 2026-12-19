import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, MapPin, BadgeCheck, TrendingDown, Target } from 'lucide-react';
import { profile, stats } from '../data/portfolio.js';
import Typewriter from './Typewriter.jsx';
import Counter from './Counter.jsx';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

function CodeCard() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        ref={ref}
        className="code-card"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="code-head">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span className="code-file">analyst.py</span>
        </div>
        <pre className="code-body">
          <code>
            <span className="tk-k">from</span> <span className="tk-v">career</span> <span className="tk-k">import</span>{' '}
            <span className="tk-f">DataAnalyst</span>
            {'\n\n'}
            <span className="tk-v">andi</span> = <span className="tk-f">DataAnalyst</span>(
            {'\n'}    <span className="tk-a">name</span>=<span className="tk-s">"Andi Yuswandi"</span>,
            {'\n'}    <span className="tk-a">certified</span>=<span className="tk-s">"BNSP Associate Data Scientist"</span>,
            {'\n'}    <span className="tk-a">stack</span>=[<span className="tk-s">"Python"</span>, <span className="tk-s">"SQL"</span>,{' '}
            <span className="tk-s">"Looker Studio"</span>],
            {'\n'}    <span className="tk-a">methods</span>=[<span className="tk-s">"EDA"</span>, <span className="tk-s">"ML"</span>,{' '}
            <span className="tk-s">"Forecasting"</span>],
            {'\n'})
            {'\n\n'}
            <span className="tk-c"># operations insight + data skills</span>
            {'\n'}
            <span className="tk-v">andi</span>.<span className="tk-f">turn_data_into</span>(<span className="tk-s">"decisions"</span>)
            {'\n'}
            <span className="tk-o">&gt;&gt;&gt; Ready to make an impact ✓</span>
          </code>
        </pre>
      </motion.div>

      <motion.div
        className="float-badge fb-1"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BadgeCheck size={18} className="accent" />
        <div>
          <strong>BNSP Certified</strong>
          <small>Associate Data Scientist</small>
        </div>
      </motion.div>
      <motion.div
        className="float-badge fb-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <Target size={18} className="accent" />
        <div>
          <strong>Recall 0.80</strong>
          <small>Churn model</small>
        </div>
      </motion.div>
      <motion.div
        className="float-badge fb-3"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <TrendingDown size={18} className="accent" />
        <div>
          <strong>MAPE 24.3% → 13.0%</strong>
          <small>SARIMA forecast</small>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);

  // Spotlight that follows the cursor
  const onMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    sectionRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="home" className="hero" ref={sectionRef} onMouseMove={onMove}>
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div initial="hidden" animate="show" className="hero-content">
          <motion.div variants={fadeUp} custom={0} className="status-pill">
            <span className="pulse" /> Open to Data Analyst / Data Scientist roles
          </motion.div>

          <motion.h1 variants={fadeUp} custom={1} className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={fadeUp} custom={2} className="hero-role">
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p variants={fadeUp} custom={3} className="hero-lead">
            I turn messy operational data into clear, data-driven business decisions — combining 3+ years of
            hands-on inventory operations with Python, SQL, and machine learning.
          </motion.p>

          <motion.div variants={fadeUp} custom={4} className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href={profile.cv} download className="btn btn-ghost">
              <Download size={18} /> Download CV
            </a>
          </motion.div>

          <motion.div variants={fadeUp} custom={5} className="hero-meta">
            <span>
              <MapPin size={16} /> {profile.location}
            </span>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
          </motion.div>
        </motion.div>

        <CodeCard />
      </div>

      <div className="container">
        <motion.div
          className="stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} format={s.format} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}
