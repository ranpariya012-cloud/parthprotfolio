import { FolderKanban } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import ProjectCard from '../components/ProjectCard';

export default function ProjectShowcase() {
  const { projects } = usePortfolio();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04 / WORK</span>
          <h2 className="section-title">SELECTED PROJECTS</h2>
        </div>

        {projects && projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        ) : (
          <div className="empty-state-box">
            <FolderKanban size={32} style={{ color: 'var(--accent)', opacity: 0.85 }} />
            <h3 className="empty-state-title">Projects are currently being updated.</h3>
            <p className="empty-state-sub">
              Case studies in SQL, Excel reporting, and data visualization are being documented and will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
