import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaGraduationCap, FaFilePdf, FaFlask } from 'react-icons/fa';
import { AcademicItem } from './types';
import './Sections.css';

// Para adicionar um trabalho: coloque o PDF em public/ e um item em
// academic.items nos arquivos src/locales/{pt,en}/translation.json.
const Academic: React.FC = () => {
  const { t } = useTranslation();
  const items = t('academic.items', { returnObjects: true }) as AcademicItem[];

  return (
    <section id="academic" className="section">
      <h2 className="section__title">{t('academic.title')}</h2>
      <p className="section__subtitle">{t('academic.subtitle')}</p>
      <div className="academic-list">
        {items.map((item) => (
          <article key={item.title} className={`card-box tcc ${item.pdf ? '' : 'tcc--soon'}`}>
            <div className="tcc__icon" aria-hidden="true">{item.pdf ? <FaGraduationCap /> : <FaFlask />}</div>
            <div>
              <p className="tcc__label">{item.type} · {item.meta}</p>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              {item.keywords && (
                <ul className="chips">
                  {item.keywords.map((k) => <li key={k} className="chip">{k}</li>)}
                </ul>
              )}
              {item.pdf ? (
                <a className="tcc__button" href={`${import.meta.env.BASE_URL}${item.pdf}`} target="_blank" rel="noopener noreferrer">
                  <FaFilePdf aria-hidden="true" /> {item.button}
                </a>
              ) : (
                <span className="pill pill--accent tcc__soon">{t('academic.soon')}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Academic;
