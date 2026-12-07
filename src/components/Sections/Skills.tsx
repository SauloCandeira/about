import React from 'react';
import { useTranslation } from 'react-i18next';
import { SkillGroup } from './types';
import './Sections.css';

const Skills: React.FC = () => {
  const { t } = useTranslation();
  const groups = t('skills.groups', { returnObjects: true }) as SkillGroup[];

  return (
    <section id="skills" className="section">
      <h2 className="section__title">{t('skills.title')}</h2>
      <div className="grid grid--3">
        {groups.map((g) => (
          <div key={g.name} className="card-box">
            <h3 className="card-box__title">{g.name}</h3>
            <ul className="chips">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="card-box callout">
        <h3 className="card-box__title">{t('skills.aiTitle')}</h3>
        <p>{t('skills.ai')}</p>
      </div>
    </section>
  );
};

export default Skills;
