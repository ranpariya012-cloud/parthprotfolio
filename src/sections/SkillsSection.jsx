import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../hooks/usePortfolio';
import DataVisual from '../components/DataVisual';

export default function SkillsSection() {
  const { skills } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ['ALL', ...unique];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'ALL') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">02 / SKILLS</span>
          <h2 className="section-title">ANALYTICAL TOOLKIT</h2>
        </div>

        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`skill-tab ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-layout">
          <div className="skills-grid">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.id || skill.name}
                className="skill-card"
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
              >
                <span className="skill-card-cat">{skill.category}</span>
                <div className="skill-card-name">
                  <span>{skill.name}</span>
                  <span className="skill-indicator" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <DataVisual />
        </div>
      </div>
    </section>
  );
}
