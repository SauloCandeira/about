import React from 'react';
import { useTranslation } from 'react-i18next';
import { EducationGroup } from './types';
import './Sections.css';

const Education: React.FC = () => {
  const { t } = useTranslation();
  const groups = t('education.groups', { returnObjects: true }) as EducationGroup[];

  return (
    <section id="education" className="section">
      <h2 className="section__title">{t('education.title')}</h2>
      <div className="grid grid--2">
        {groups.map((g) => (
          <div key={g.name} className="card-box">
            <h3 className="card-box__title">{g.name}</h3>
            <ul className="edu-list">
              {g.items.map((e) => (
                <li key={e.course}>
                  <strong>{e.course}</strong>
                  <span className="muted">
                    {e.school}{e.period ? ` · ${e.period}` : ''}
                  </span>
                  {e.status && <span className="pill pill--accent">{e.status}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
