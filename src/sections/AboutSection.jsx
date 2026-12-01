import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';

export default function AboutSection() {
  const { profile } = usePortfolio();

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01 / ABOUT</span>
          <h2 className="section-title">THE PERSON BEHIND THE DATA</h2>
        </div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="about-manifesto">
              DATA IS EVERYWHERE.
              <br />
              <span>CLARITY IS THE DIFFERENCE.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="about-bio">
              {profile?.bio ||
                'Currently working as a Data Analyst with practical knowledge of SQL, Excel, and data analysis. Skilled in analysing data, preparing reports, and generating useful insights to support better decision-making. Passionate about learning new tools and continuously improving data analysis skills.'}
            </p>

            <div className="about-pillars">
              <div className="about-pillar">
                <div className="about-pillar-label">01 // ANALYSIS</div>
                <div className="about-pillar-text">
                  Querying with SQL, cleaning raw datasets, and structuring reliable data.
                </div>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-label">02 // REPORTING</div>
                <div className="about-pillar-text">
                  Excel formulas, Pivot Tables, and clear visual reporting for decisions.
                </div>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-label">03 // MINDSET</div>
                <div className="about-pillar-text">
                  Structured problem solving and continuous learning in data analytics.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
