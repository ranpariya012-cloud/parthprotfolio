import { motion } from 'framer-motion';
import {
  Database,
  FileBarChart2,
  FileSpreadsheet,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';

const ICON_MAP = {
  FileSpreadsheet,
  Sparkles,
  FileBarChart2,
  LineChart,
  Database,
};

export default function ServicesSection() {
  const { services } = usePortfolio();

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">06 / SERVICES</span>
          <h2 className="section-title">HOW I CAN HELP</h2>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon] || Database;
            return (
              <motion.article
                key={service.id || service.title}
                className="service-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="service-icon-box" aria-hidden="true">
                  <IconComponent size={20} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
