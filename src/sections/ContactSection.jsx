import { motion } from 'framer-motion';
import { Download, Mail, MapPin, MessageCircle } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';

export default function ContactSection() {
  const { profile, settings } = usePortfolio();

  const whatsappUrl = profile?.whatsapp || settings?.whatsapp || 'https://wa.me/919723198913';
  const email = profile?.email || settings?.email || 'ranpariya012@gmail.com';
  const location = profile?.location || settings?.location || 'Ahmedabad, Gujarat';
  const linkedin = profile?.linkedin_url || settings?.linkedin_url || '';
  const cvUrl = profile?.cv_url || settings?.cv_url || '/CV-Parth-Ranpariya.pdf';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">07 / CONTACT</span>
          <h2 className="section-title">START A CONVERSATION</h2>
        </div>

        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <h3 className="contact-headline">LET&apos;S TURN DATA INTO INSIGHT.</h3>
            <p className="contact-sub">
              Have data, a problem, or an idea?
              <br />
              Let&apos;s talk.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} />
                <span>LET&apos;S TALK</span>
              </a>

              <a
                href={cvUrl}
                download="CV-Parth-Ranpariya.pdf"
                className="btn btn-outline"
              >
                <Download size={16} />
                <span>DOWNLOAD CV</span>
              </a>
            </div>
          </div>

          <div className="contact-info-list">
            <div>
              <div className="contact-info-label">
                <Mail size={12} style={{ display: 'inline', marginRight: '6px' }} />
                Email
              </div>
              <a href={`mailto:${email}`} className="contact-info-value">
                {email}
              </a>
            </div>

            <div>
              <div className="contact-info-label">
                <MapPin size={12} style={{ display: 'inline', marginRight: '6px' }} />
                Location
              </div>
              <div className="contact-info-value">{location}</div>
            </div>

            {linkedin && (
              <div>
                <div className="contact-info-label">LinkedIn</div>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-value"
                >
                  Connect on LinkedIn
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
