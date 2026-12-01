import { Link } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolio';

export default function Dashboard() {
  const { projects, experience, education, skills, certificates, services, source } = usePortfolio();

  const stats = [
    { label: 'Projects', value: projects.length, to: '/admin/projects' },
    { label: 'Experience', value: experience.length, to: '/admin/experience' },
    { label: 'Education', value: education.length, to: '/admin/education' },
    { label: 'Skills', value: skills.length, to: '/admin/skills' },
    { label: 'Certificates', value: certificates.length, to: '/admin/certificates' },
    { label: 'Services', value: services.length, to: '/admin/services' },
  ];

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Dashboard Overview</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Data source: <strong style={{ color: 'var(--accent)' }}>{source.toUpperCase()}</strong>
          </p>
        </div>
        <Link to="/admin/projects" className="btn btn-primary btn-sm">
          Manage Projects
        </Link>
      </div>

      <div className="admin-stats-grid">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="admin-stat-card">
            <div className="admin-stat-label">{s.label}</div>
            <div className="admin-stat-value">{s.value}</div>
          </Link>
        ))}
      </div>

      <div className="admin-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '10px' }}>
          Quick Actions
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '18px' }}>
          All changes saved in this panel update your Supabase PostgreSQL database and automatically
          reflect on the public portfolio.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link to="/admin/profile" className="btn btn-outline btn-sm">
            Edit Profile &amp; CV
          </Link>
          <Link to="/admin/skills" className="btn btn-outline btn-sm">
            Update Skills
          </Link>
          <Link to="/admin/certificates" className="btn btn-outline btn-sm">
            Add Certificate
          </Link>
          <Link to="/admin/settings" className="btn btn-outline btn-sm">
            Site Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
