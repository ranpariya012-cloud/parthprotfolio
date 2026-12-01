import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';

const QUICK_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const { profile, settings } = usePortfolio();

  const email = profile?.email || settings?.email || 'ranpariya012@gmail.com';
  const whatsapp = profile?.whatsapp || settings?.whatsapp || 'https://wa.me/919723198913';
  const linkedin = profile?.linkedin_url || settings?.linkedin_url || '';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                marginBottom: '8px',
              }}
            >
              {profile?.name || 'PARTH RANPARIYA'}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              {profile?.title || 'DATA ANALYST / DATA ANALYTICS ENTHUSIAST'}
            </div>
          </div>

          <div className="footer-links" aria-label="Footer Quick Links">
            {QUICK_LINKS.map((item) => (
              <a key={item.id} href={`/#${item.id}`} className="footer-link">
                {item.label}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a href={`mailto:${email}`} className="footer-link">
              Email: {email}
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="footer-link">
              WhatsApp
            </a>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Parth Ranpariya. All rights reserved.</span>
          <Link
            to="/admin/login"
            className="footer-admin-trigger"
            aria-label="Admin Portal"
            title="Admin Portal"
          >
            <Lock size={13} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
