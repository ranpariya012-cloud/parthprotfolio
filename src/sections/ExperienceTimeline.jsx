import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';

export default function ExperienceTimeline() {
  const { experience } = usePortfolio();

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">03 / EXPERIENCE</span>
          <h2 className="section-title">PROFESSIONAL JOURNEY</h2>
        </div>

        <div className="timeline">
          {experience.map((item, idx) => (
            <motion.article
              key={item.id || idx}
              className="timeline-item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-top">
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-date">
                  {item.start_date} — {item.end_date}
                </span>
              </div>
              <div className="timeline-company">{item.company}</div>

              {Array.isArray(item.bullets) && item.bullets.length > 0 ? (
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                item.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    {item.description}
                  </p>
                )
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
