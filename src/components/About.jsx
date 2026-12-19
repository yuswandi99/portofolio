import { motion } from 'framer-motion';
import { profile, highlights } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';
import { DynamicIcon } from './Icons.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader eyebrow="About me" title="From the warehouse floor to data science" />

        <div className="about-grid">
          <Reveal className="about-text">
            <p className="lead">{profile.summary}</p>
            <p>
              Scanning ~1,800 tires per shift taught me something most datasets don&apos;t show: every number has a
              process behind it. I bring that operational lens to analysis — checking how data was produced,
              cleaning it carefully, and translating results into actions a team can actually take.
            </p>
            <div className="about-tags">
              {['Python', 'SQL', 'Machine Learning', 'Forecasting', 'Looker Studio', 'Finance background'].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="highlight-grid">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.08}>
                <motion.div className="card highlight-card" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <div className="icon-wrap">
                    <DynamicIcon name={h.icon} />
                  </div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
