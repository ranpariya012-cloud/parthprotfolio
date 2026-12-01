import { NavLink, Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile', icon: User },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/certificates', label: 'Certificates', icon: Award },
  { to: '/admin/services', label: 'Services', icon: Wrench },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const { logout } = useAuth();

  return (
    <aside className="admin-sidebar">
      <div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.05rem',
            letterSpacing: '0.06em',
          }}
        >
          PARTH // ADMIN
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--accent)',
            marginTop: '4px',
          }}
        >
          PORTFOLIO CMS
        </div>
      </div>

      <nav className="admin-nav" aria-label="Admin Navigation">
        {ADMIN_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Link to="/" className="admin-nav-link" target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} />
          <span>View Public Site</span>
        </Link>
        <button
          type="button"
          onClick={logout}
          className="admin-nav-link"
          style={{ color: 'var(--danger)', textAlign: 'left' }}
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
