import { motion } from 'framer-motion';
import { skills } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';
import { DynamicIcon } from './Icons.jsx';

const marquee = ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels', 'Matplotlib', 'Seaborn', 'Looker Studio', 'DBeaver', 'Google Colab', 'Git', 'VS Code'];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Toolkit & strengths"
          subtitle="The tools and methods I use to go from raw data to decisions."
        />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="marquee-item">
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="skills-grid">
          {skills.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <div className="card skill-card">
                <div className="skill-head">
                  <div className="icon-wrap">
                    <DynamicIcon name={group.icon} />
                  </div>
                  <h3>{group.title}</h3>
                </div>
                <div className="tag-row">
                  {group.items.map((item, i) => (
                    <motion.span
                      key={item}
                      className="chip"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.03 }}
                      whileHover={{ y: -3 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
