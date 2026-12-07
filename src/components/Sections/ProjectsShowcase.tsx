import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaGlobeAmericas, FaProjectDiagram, FaBookOpen } from 'react-icons/fa';
import { ProjectItem } from './types';
import './Sections.css';

const icons = [FaGlobeAmericas, FaProjectDiagram, FaBookOpen];

const ProjectsShowcase: React.FC = () => {
  const { t } = useTranslation();
  const items = t('projects.items', { returnObjects: true }) as ProjectItem[];

  return (
    <section id="projects" className="section">
      <h2 className="section__title">{t('projects.title')}</h2>
      <p className="section__subtitle">{t('projects.subtitle')}</p>
      <div className="grid grid--3">
        {items.map((p, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article key={p.name} className="card-box project-card">
              <div className="project-card__icon" aria-hidden="true"><Icon /></div>
              <h3>{p.name}</h3>
              <p className="project-card__tag">{p.tag}</p>
              <p>{p.desc}</p>
              <ul className="chips">
                {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
