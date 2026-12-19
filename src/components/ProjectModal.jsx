import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons.jsx';

function BarChart({ chart }) {
  return (
    <div className="chart">
      <div className="chart-head">
        <h4>{chart.title}</h4>
        <span>{chart.note}</span>
      </div>
      <div className="bars">
        {chart.items.map((item, i) => (
          <div key={item.label} className="bar-row">
            <span className="bar-label">{item.label}</span>
            <div className="bar-track">
              <motion.div
                className={`bar-fill ${item.muted ? 'muted' : ''}`}
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / chart.max) * 100}%` }}
                transition={{ duration: 1, delay: 0.25 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="bar-value">{item.display}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DonutChart({ chart }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="chart">
      <div className="chart-head">
        <h4>{chart.title}</h4>
      </div>
      <div className="donut-wrap">
        <svg viewBox="0 0 140 140" className="donut" role="img" aria-label={`${chart.value}% ${chart.label}`}>
          <circle cx="70" cy="70" r={r} className="donut-track" />
          <motion.circle
            cx="70"
            cy="70"
            r={r}
            className="donut-fill"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - chart.value / 100) }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            transform="rotate(-90 70 70)"
          />
          <text x="70" y="68" textAnchor="middle" className="donut-value">
            {chart.value}%
          </text>
          <text x="70" y="86" textAnchor="middle" className="donut-caption">
            of members
          </text>
        </svg>
        <ul className="legend">
          <li>
            <span className="swatch swatch-accent" /> {chart.label} — {chart.value}%
          </li>
          <li>
            <span className="swatch swatch-muted" /> {chart.rest} — {100 - chart.value}%
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close" autoFocus>
          <X size={20} />
        </button>

        <span className="project-cat">{project.category}</span>
        <h3 id="modal-title" className="modal-title">
          {project.title}
        </h3>
        <p className="modal-summary">{project.summary}</p>

        <div className="project-metrics modal-metrics">
          {project.metrics.map((m) => (
            <div key={m.label} className="metric">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        {project.chart?.type === 'bars' && <BarChart chart={project.chart} />}
        {project.chart?.type === 'donut' && <DonutChart chart={project.chart} />}

        <h4 className="modal-subhead">What I did &amp; found</h4>
        <ul className="modal-points">
          {project.points.map((p) => (
            <li key={p}>
              <CheckCircle2 size={18} className="accent" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <div className="tag-row">
          {project.tech.map((t) => (
            <span key={t} className="chip chip-sm">
              {t}
            </span>
          ))}
        </div>

        {project.github && (
          <div className="modal-actions">
            <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
              <GithubIcon size={18} /> View on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
