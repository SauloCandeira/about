import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FaGlobeAmericas, FaProjectDiagram, FaBookOpen, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { ProjectItem } from './types';
import hkLogo from '../../assets/hk-logo.jpeg';
import htmLogo from '../../assets/htm-logo.jpeg';
import orangeLogo from '../../assets/orange-logo.jpeg';
import './Sections.css';

const icons = [FaGlobeAmericas, FaProjectDiagram, FaBookOpen];
// Projetos em desenvolvimento. Mesma ordem de projects.archived nas traduções: HKTEC, IHK, Orange Eletrics
const archivedImages = [htmLogo, hkLogo, orangeLogo];

interface ArchivedItem { name: string; tag: string; desc: string }

const ProjectsShowcase: React.FC = () => {
  const { t } = useTranslation();
  const items = t('projects.items', { returnObjects: true }) as ProjectItem[];
  const archived = t('projects.archived', { returnObjects: true }) as ArchivedItem[];
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.carousel__item');
    const step = card ? card.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="section">
      <h2 className="section__title">{t('projects.title')}</h2>
      <p className="section__subtitle">{t('projects.subtitle')}</p>

      <div className="carousel">
        <button type="button" className="carousel__btn carousel__btn--prev" onClick={() => scroll(-1)} aria-label={t('projects.prev')}>
          <FaChevronLeft size={16} aria-hidden="true" />
        </button>

        <div className="carousel__track" ref={trackRef}>
          {items.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article key={p.name} className="card-box project-card carousel__item">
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

          {archived.map((p, i) => (
            <article key={p.name} className="card-box project-card carousel__item project-card--archived">
              <div className="project-card--archived__content">
                <img src={archivedImages[i]} alt="" className="project-card__logo" />
                <h3>{p.name}</h3>
                <p className="project-card__tag">{p.tag}</p>
                <p>{p.desc}</p>
              </div>
              <span className="project-card--archived__label">{t('projects.archivedLabel')}</span>
            </article>
          ))}
        </div>

        <button type="button" className="carousel__btn carousel__btn--next" onClick={() => scroll(1)} aria-label={t('projects.next')}>
          <FaChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
