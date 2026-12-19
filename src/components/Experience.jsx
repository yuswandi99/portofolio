import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { experience } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = experience[active];

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="Hands-on data work and years of keeping real-world inventory data accurate."
        />

        <Reveal className="exp-wrap">
          <div className="exp-tabs" role="tablist" aria-label="Experience">
            {experience.map((e, i) => (
              <button
                key={e.company}
                role="tab"
                aria-selected={active === i}
                className={`exp-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                {active === i && <motion.span layoutId="exp-indicator" className="exp-indicator" />}
                <span className="exp-tab-company">{e.company}</span>
                <span className="exp-tab-period">{e.period}</span>
              </button>
            ))}
          </div>

          <div className="exp-panel card" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="exp-head">
                  <div>
                    <h3>
                      {job.role} <span className="accent">@ {job.company}</span>
                    </h3>
                    <div className="exp-meta">
                      <span>
                        <Calendar size={15} /> {job.period}
                      </span>
                      <span>
                        <Briefcase size={15} /> {job.type}
                      </span>
                    </div>
                  </div>
                </div>
                <ul className="exp-points">
                  {job.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                    >
                      <ChevronRight size={18} className="accent" />
                      <span>{p}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="tag-row">
                  {job.tags.map((t) => (
                    <span key={t} className="chip chip-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
