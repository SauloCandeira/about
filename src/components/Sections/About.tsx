import React from 'react';
import { useTranslation } from 'react-i18next';
import './Sections.css';

const About: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="section">
      <h2 className="section__title">{t('about.title')}</h2>
      <div className="card-box">
        <p>{t('about.text')}</p>
      </div>
    </section>
  );
};

export default About;
