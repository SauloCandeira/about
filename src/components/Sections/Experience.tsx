import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExperienceItem } from './types';
import './Sections.css';

const Experience: React.FC = () => {
  const { t } = useTranslation();
  const items = t('experience.items', { returnObjects: true }) as ExperienceItem[];

  return (
    <section id="experience" className="section">
      <h2 className="section__title">{t('experience.title')}</h2>
      <ol className="timeline-list">
        {items.map((item) => (
          <li key={item.company} className="timeline-list__item">
            <div className="timeline-list__head">
              <h3>{item.role} <span className="muted">· {item.company}</span></h3>
              <span className="pill">{item.period}</span>
            </div>
            <ul>
              {item.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
