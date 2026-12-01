import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';

export default function EducationTimeline() {
  const { education } = usePortfolio();

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">05 / EDUCATION</span>
          <h2 className="section-title">ACADEMIC FOUNDATION</h2>
        </div>

        <div className="timeline">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id || idx}
              className="timeline-item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-top">
                <h3 className="timeline-role">{edu.degree}</h3>
                <span className="timeline-date">
                  {edu.start_year}–{edu.end_year}
                </span>
              </div>

              <div className="timeline-company">{edu.institution}</div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                {edu.score && (
                  <span className="tech-tag" style={{ color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
                    {edu.score}
                  </span>
                )}
                {edu.description && (
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {edu.description}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
