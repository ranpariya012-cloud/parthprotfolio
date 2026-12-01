import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, MessageCircle } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import parthFallback from '../assets/parth.png';

export default function Hero() {
  const { profile, settings } = usePortfolio();
  const { scrollY } = useScroll();
  const yPortrait = useTransform(scrollY, [0, 500], [0, 42]);

  const name = profile?.name || 'PARTH RANPARIYA';
  const heroStatement =
    profile?.hero_statement ||
    settings?.hero_statement ||
    'I turn data into insights that make decisions clearer.';
  const cvUrl = profile?.cv_url || settings?.cv_url || '/CV-Parth-Ranpariya.pdf';
  const whatsappUrl = profile?.whatsapp || settings?.whatsapp || 'https://wa.me/919723198913';
  const portraitSrc = profile?.profile_image_url || parthFallback;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="hero-kicker">
              <span className="hero-kicker-pulse" aria-hidden="true" />
              <span>AHMEDABAD, GUJARAT // DATA ANALYTICS</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-name">
              {name}
            </motion.h1>

            <motion.div variants={itemVariants} className="hero-roles">
              <span>DATA ANALYST</span>
              <span className="hero-role-sep">/</span>
              <span>DATA ANALYTICS ENTHUSIAST</span>
            </motion.div>

            <motion.p variants={itemVariants} className="hero-statement">
              &ldquo;{heroStatement}&rdquo;
            </motion.p>

            <motion.div variants={itemVariants} className="hero-skills-strip">
              <span>SQL</span>
              <span className="dot">·</span>
              <span>Excel</span>
              <span className="dot">·</span>
              <span>Data Analysis</span>
              <span className="dot">·</span>
              <span>Data Cleaning</span>
              <span className="dot">·</span>
              <span>Reporting</span>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-cta-group">
              <a
                href={cvUrl}
                download="CV-Parth-Ranpariya.pdf"
                className="btn btn-primary"
              >
                <Download size={16} />
                <span>DOWNLOAD MY CV</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={16} />
                <span>LET&apos;S TALK</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-portrait-wrap"
            style={{ y: yPortrait }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="hero-portrait-frame">
              <img
                src={portraitSrc}
                alt="Parth Ranpariya — Data Analyst"
                className="hero-portrait-img"
                onError={(e) => {
                  e.currentTarget.src = parthFallback;
                }}
              />
            </div>
            <div className="hero-portrait-meta">
              <span>PARTH RANPARIYA</span>
              <span>PORTRAIT // 2026</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-hidden="true"
      >
        <span>SCROLL</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
}
