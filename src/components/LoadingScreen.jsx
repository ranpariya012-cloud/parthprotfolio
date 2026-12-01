export default function LoadingScreen({ label = 'INITIALIZING PORTFOLIO' }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-bars" aria-hidden="true">
        <span className="loading-bar" />
        <span className="loading-bar" />
        <span className="loading-bar" />
        <span className="loading-bar" />
      </div>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.18em',
          color: 'var(--text-muted)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
