import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Sparkles
} from 'lucide-react';
import skillsData from '../data/skillsData';
import InteractiveStage from '../components/InteractiveStage';

const categoryMeta = {
  'Programming Languages': { icon: Code2, span: 'span-4', group: 'Engineering' },
  'Artificial Intelligence & Machine Learning': {
    icon: BrainCircuit,
    span: 'span-8',
    group: 'AI & GenAI'
  },
  'LLM & RAG Engineering': { icon: Sparkles, span: 'span-6', group: 'AI & GenAI' },
  'Data Science & Business Intelligence': {
    icon: BarChart3,
    span: 'span-6',
    group: 'Data & BI'
  },
  'Frontend Development': { icon: Layout, span: 'span-3', group: 'Engineering' },
  'Backend Development': { icon: Server, span: 'span-3', group: 'Engineering' },
  'Database & Development Tools': {
    icon: Database,
    span: 'span-3',
    group: 'Data & BI'
  },
  'Development & Design': { icon: Compass, span: 'span-3', group: 'Engineering' }
};

const filterGroups = ['All', 'AI & GenAI', 'Data & BI', 'Engineering'];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleSkills =
    activeFilter === 'All'
      ? skillsData
      : skillsData.filter(
          (item) => categoryMeta[item.category]?.group === activeFilter
        );

  return (
    <section id="skills" className="section skills-section">
      <div className="section-atmosphere skills-atmosphere" aria-hidden="true" />
      <div className="section-container">
        <div className="section-header-split">
          <div className="section-heading">
            <span className="section-label">TECHNICAL EXPERTISE</span>
            <h2>Technical Capabilities &amp; Skills</h2>
          </div>

          <p className="section-subcopy">
            Technologies, tools, and engineering concepts I explore and use to
            develop applications.
          </p>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by domain">
          {filterGroups.map((group) => {
            const isSelected = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`skills-filter-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(group)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{group}</span>
              </button>
            );
          })}
        </div>

        <div className={`skills-bento ${activeFilter !== 'All' ? 'is-filtered' : ''}`}>
          {visibleSkills.map((group, index) => {
            const meta = categoryMeta[group.category] || {
              icon: Code2,
              span: 'span-4'
            };
            const Icon = meta.icon;

            return (
              <motion.div
                key={group.category}
                className={`skill-bento-slot ${activeFilter === 'All' ? meta.span : 'span-6'}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <InteractiveStage as="article" className="skill-bento-card" intensity={4}>
                  <div>
                    <div className="skill-card-header">
                      <div className="skill-card-title-group">
                        <span className="skill-icon-box" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <h3>{group.category}</h3>
                      </div>

                      <span className="skill-count">{group.skills.length}</span>
                    </div>

                    <div className="skill-list">
                      {group.skills.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </InteractiveStage>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
