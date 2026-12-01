import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, FileText, X } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';

export default function CertificateGallery() {
  const { certificates } = usePortfolio();
  const [selected, setSelected] = useState(null);

  if (!certificates || certificates.length === 0) return null;

  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">CERTIFICATIONS</span>
          <h2 className="section-title">VERIFIED CREDENTIALS</h2>
        </div>

        <div className="cert-grid">
          {certificates.map((cert, idx) => (
            <motion.button
              key={cert.id || idx}
              type="button"
              className="cert-card"
              onClick={() => setSelected(cert)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span className="cert-org">{cert.organization}</span>
                <Award size={18} style={{ color: 'var(--accent)' }} />
              </div>
              <div className="cert-name">{cert.name}</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginTop: 'auto',
                }}
              >
                ISSUED // {cert.issue_date}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  color: 'var(--text-secondary)',
                }}
              >
                <X size={20} />
              </button>

              <span className="cert-org">{selected.organization}</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  marginTop: '8px',
                  marginBottom: '6px',
                }}
              >
                {selected.name}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  marginBottom: '20px',
                }}
              >
                DATE: {selected.issue_date}
              </p>

              {selected.image_url && (
                <img
                  src={selected.image_url}
                  alt={selected.name}
                  style={{
                    width: '100%',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '20px',
                  }}
                />
              )}

              {selected.description && (
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.7 }}>
                  {selected.description}
                </p>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {selected.pdf_url && (
                  <a
                    href={selected.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FileText size={15} />
                    <span>View Certificate PDF</span>
                  </a>
                )}
                {selected.verification_url && (
                  <a
                    href={selected.verification_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <ExternalLink size={15} />
                    <span>Verify Credential</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
