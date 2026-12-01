import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            letterSpacing: '0.18em',
            color: 'var(--accent)',
            marginBottom: '14px',
          }}
        >
          ERROR // 404
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            marginBottom: '16px',
          }}
        >
          DATA POINT NOT FOUND
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', marginBottom: '28px' }}>
          The route you requested does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Portfolio
        </Link>
      </main>
    </PageTransition>
  );
}
