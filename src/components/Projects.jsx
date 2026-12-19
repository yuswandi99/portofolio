import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import Reveal, { SectionHeader } from './Reveal.jsx';
import ProjectModal from './ProjectModal.jsx';
import { GithubIcon } from './Icons.jsx';

const filters = ['All', ...new Set(projects.map((p) => p.category))];

function ProjectCard({ project, onOpen }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--cx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--cy', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="card project-card"
      onMouseMove={onMove}
    >
      <div className="project-top">
        <span className="project-cat">{project.category}</span>
        {project.badge && <span className="project-badge">{project.badge}</span>}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <div className="project-metrics">
        {project.metrics.map((m) => (
          <div key={m.label} className="metric">
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>

      <div className="tag-row">
        {project.tech.map((t) => (
          <span key={t} className="chip chip-sm">
            {t}
          </span>
        ))}
      </div>

      <div className="project-actions">
        <button className="btn btn-primary btn-sm" onClick={() => onOpen(project)}>
          <Maximize2 size={15} /> Case study
        </button>
        {project.github && (
          <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noreferrer">
            <GithubIcon size={15} /> Code <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work"
          subtitle="End-to-end projects — from data cleaning to models to business recommendations. Open a case study for the details."
        />

        <Reveal className="filter-bar" as="div">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" />}
              <span className="filter-label">{f}</span>
            </button>
          ))}
        </Reveal>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
