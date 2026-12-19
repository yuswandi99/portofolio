import { motion } from 'framer-motion';
import { GraduationCap, Award, ArrowUpRight, Calendar } from 'lucide-react';
import { education, certifications } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader eyebrow="Education & Certifications" title="Learning, formally and continuously" />

        <div className="edu-grid">
          <div>
            <Reveal>
              <h3 className="col-title">
                <GraduationCap size={20} className="accent" /> Education & Training
              </h3>
            </Reveal>
            <div className="timeline">
              {education.map((e, i) => (
                <Reveal key={e.degree} delay={i * 0.1} className="timeline-item">
                  <span className={`timeline-dot ${e.current ? 'current' : ''}`} />
                  <div className="card edu-card">
                    <div className="edu-top">
                      <span className="edu-period">
                        <Calendar size={14} /> {e.period}
                      </span>
                      {e.current && <span className="project-badge">In progress</span>}
                      {e.gpa && <span className="project-badge">GPA {e.gpa}</span>}
                    </div>
                    <h4>{e.degree}</h4>
                    <p className="edu-school">{e.school}</p>
                    {e.details.map((d) => (
                      <p key={d.label} className="edu-detail">
                        <strong>{d.label}:</strong> {d.text}
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3 className="col-title">
                <Award size={20} className="accent" /> Certifications
              </h3>
            </Reveal>
            <div className="cert-list">
              {certifications.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.08}>
                  <motion.div className="card cert-card" whileHover={{ x: 6 }}>
                    <div className="cert-icon">
                      <Award size={20} />
                    </div>
                    <div className="cert-body">
                      <h4>{c.title}</h4>
                      <p>
                        {c.issuer} · {c.year}
                      </p>
                    </div>
                    {c.link && (
                      <a
                        className="icon-btn"
                        href={c.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View credential: ${c.title}`}
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    )}
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
