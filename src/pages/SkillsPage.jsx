import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Layout,
  Search,
  Server,
  Sparkles,
  X
} from 'lucide-react';
import { detailedSkillsData } from '../data/skillsData';
import SplitText from '../components/motion/SplitText';
import SpotlightCard from '../components/motion/SpotlightCard';
import PageTransition from '../components/motion/PageTransition';
import OrbitalTechSystem from '../components/OrbitalTechSystem';

const categoryIcons = {
  languages: Code2,
  'ai-ml': BrainCircuit,
  'nlp-transformers': Sparkles,
  'genai-llms': Bot,
  'rag-vectors': Layers,
  'data-analytics': BarChart3,
  frontend: Layout,
  backend: Server,
  'databases-tools': Database
};

const domainFilters = [
  'All',
  'Intelligent Systems',
  'Language & RAG',
  'Analytics & BI',
  'Product Engineering',
  'Core Foundations'
];

function matchesDomain(item, filter) {
  if (filter === 'All') return true;
  if (filter === 'Language & RAG') {
    return (
      item.id === 'nlp-transformers' ||
      item.id === 'genai-llms' ||
      item.id === 'rag-vectors'
    );
  }
  return item.domain === filter;
}

export default function SkillsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return detailedSkillsData
      .filter((group) => matchesDomain(group, activeFilter))
      .map((group) => {
        if (!normalizedQuery) return group;
        const matchingSkills = group.skills.filter((skill) =>
          skill.toLowerCase().includes(normalizedQuery)
        );
        const categoryMatches = group.category
          .toLowerCase()
          .includes(normalizedQuery);
        return {
          ...group,
          skills: categoryMatches ? group.skills : matchingSkills,
          _keep: categoryMatches || matchingSkills.length > 0
        };
      })
      .filter((group) => group._keep !== false);
  }, [activeFilter, normalizedQuery]);

  const totalUniqueTechnologies = useMemo(() => {
    const unique = new Set();
    detailedSkillsData.forEach((group) => {
      group.skills.forEach((skill) => unique.add(skill));
    });
    return unique.size;
  }, []);

  return (
    <PageTransition>
      <section className="section page-hero-section">
        <div className="section-atmosphere skills-atmosphere" aria-hidden="true" />
        <div className="section-container">
          <div className="page-header-block">
            <span className="section-label">TECHNICAL CAPABILITIES</span>
            <SplitText
              tag="h1"
              text="Skills & Technology Architecture"
              className="page-title"
              effect="rise"
              splitType="chars"
              delay={28}
              duration={0.85}
              trigger="load"
              hoverEffect="lift"
              accentColor="var(--primary)"
              textAlign="left"
            />
            <p className="section-subcopy">
              Technologies, frameworks, and engineering concepts I explore and
              apply across AI systems, data analytics, and full-stack software.
            </p>

            <div className="skills-stats-row">
              <div className="mini-stat-pill">
                <strong>{detailedSkillsData.length}</strong>
                <span>Skill Categories</span>
              </div>
              <div className="mini-stat-pill">
                <strong>{totalUniqueTechnologies}</strong>
                <span>Technologies &amp; Concepts</span>
              </div>
            </div>
          </div>

          {/* 3D Orbital Technology Visualization */}
          <OrbitalTechSystem
            onSelectTech={(techName) => {
              setActiveFilter('All');
              setQuery(techName === 'Microsoft Power BI' ? 'Power BI' : techName);
            }}
          />

          {/* Interactive Filter & Search Controls */}
          <div className="skills-toolbar">
            <div className="skills-filter-bar" role="tablist" aria-label="Filter skill categories">
              {domainFilters.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`skills-filter-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skills-page-filter-pill"
                        className="skills-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span>{filter}</span>
                  </button>
                );
              })}
            </div>

            <div className="skills-search-box">
              <Search size={15} aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Filter technologies (e.g. FAISS, PyTorch, React)..."
                aria-label="Filter technologies"
              />
              {query && (
                <button
                  type="button"
                  className="skills-search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* 9-Category Interactive Grid */}
          {filteredCategories.length === 0 ? (
            <div className="empty-filter-state">
              <p>No matching skills found for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setQuery('');
                  setActiveFilter('All');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="skills-page-grid">
              {filteredCategories.map((group, index) => {
                const Icon = categoryIcons[group.id] || Code2;
                const isWide =
                  activeFilter === 'All' &&
                  !normalizedQuery &&
                  (group.id === 'data-analytics' || group.id === 'rag-vectors');

                return (
                  <motion.div
                    key={group.id}
                    className={`skills-page-slot ${isWide ? 'is-wide' : ''}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.38, delay: index * 0.04 }}
                  >
                    <SpotlightCard className="skill-bento-card skill-page-card">
                      <div>
                        <div className="skill-card-header">
                          <div className="skill-card-title-group">
                            <span className="skill-icon-box" aria-hidden="true">
                              <Icon size={18} />
                            </span>
                            <div>
                              <span className="skill-domain-tag">
                                {group.domain}
                              </span>
                              <h3>{group.category}</h3>
                            </div>
                          </div>

                          <span className="skill-count">
                            {group.skills.length}
                          </span>
                        </div>

                        <p className="skill-group-summary">{group.summary}</p>
                      </div>

                      <div className="skill-list">
                        {group.skills.map((skill) => (
                          <span className="skill-tag" key={`${group.id}-${skill}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
