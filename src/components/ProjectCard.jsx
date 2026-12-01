import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link to={`/project/${project.id}`} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="project-card-media">
          {project.main_image_url ? (
            <img src={project.main_image_url} alt={project.title} loading="lazy" />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.12em',
              }}
            >
              CASE STUDY // {project.category || 'ANALYTICS'}
            </div>
          )}
        </div>

        <div className="project-card-body">
          <div className="project-card-meta">
            <span>{project.category || 'Data Analytics'}</span>
            <span>{project.project_date || '2026'}</span>
          </div>

          <h3 className="project-card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <span>{project.title}</span>
            <ArrowUpRight size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          </h3>

          <p className="project-card-desc">{project.short_description}</p>

          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <div className="project-tech-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}
