import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaLayerGroup, FaBrain, FaMicrochip } from 'react-icons/fa';
import { RoleItem } from './types';
import './Sections.css';

const icons = [FaLayerGroup, FaBrain, FaMicrochip];

const Roles: React.FC = () => {
  const { t } = useTranslation();
  const items = t('roles.items', { returnObjects: true }) as RoleItem[];

  return (
    <section id="roles" className="section">
      <h2 className="section__title">{t('roles.title')}</h2>
      <div className="grid grid--3">
        {items.map((r, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article key={r.name} className="card-box role-card">
              <div className="role-card__head">
                <span className="project-card__icon" aria-hidden="true"><Icon /></span>
                <h3>{r.name}</h3>
              </div>
              <p className="role-card__summary">{r.summary}</p>
              <ul className="role-card__list">
                {r.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <ul className="chips">
                {r.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Roles;
