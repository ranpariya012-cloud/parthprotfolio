import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { fetchProjectById } from '../services/portfolioService';
import PageTransition from '../components/PageTransition';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    let mounted = true;
    fetchProjectById(id).then((data) => {
      if (mounted) {
        setProject(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [id]);

  return (
    <PageTransition>
      <Navbar />
      <main className="project-detail-page">
        <div className="container">
          <Link to="/" className="btn btn-outline btn-sm" style={{ marginBottom: '32px' }}>
            <ArrowLeft size={15} />
            <span>Back to Portfolio</span>
          </Link>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '720px' }}>
              <div className="skeleton-line" style={{ width: '35%' }} />
              <div className="skeleton-line" style={{ width: '75%', height: '38px' }} />
              <div className="skeleton-line" style={{ width: '100%', height: '140px' }} />
            </div>
          ) : !project ? (
            <div className="empty-state-box">
              <h1 className="empty-state-title">Project Not Found</h1>
              <p className="empty-state-sub">
                This project may have been unpublished or moved.
              </p>
              <Link to="/" className="btn btn-primary btn-sm">
                Return Home
              </Link>
            </div>
          ) : (
            <article>
              <div className="section-header" style={{ marginBottom: '28px' }}>
                <span className="section-index">
                  {project.category || 'DATA ANALYTICS'} // {project.project_date || '2026'}
                </span>
                <h1 className="section-title">{project.title}</h1>
              </div>

              {project.main_image_url && (
                <div
                  style={{
                    marginBottom: '36px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <img
                    src={project.main_image_url}
                    alt={project.title}
                    style={{ width: '100%', maxHeight: '540px', objectFit: 'cover' }}
                  />
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '28px',
                }}
              >
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <Github size={15} />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {project.live_demo_url && (
                  <a
                    href={project.live_demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                <div className="project-tech-list" style={{ marginBottom: '28px' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.05rem',
                  lineHeight: 1.8,
                  maxWidth: '780px',
                  whiteSpace: 'pre-line',
                }}
              >
                {project.full_description || project.short_description}
              </div>

              {Array.isArray(project.gallery_images) && project.gallery_images.length > 0 && (
                <div className="project-gallery">
                  {project.gallery_images.map((imgUrl, idx) => (
                    <img
                      key={idx}
                      src={imgUrl}
                      alt={`${project.title} gallery ${idx + 1}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </article>
          )}
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
