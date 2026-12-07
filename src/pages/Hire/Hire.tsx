// src/pages/Hire/Hire.tsx — página de destino para anúncios (/contratar)
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaLaptopCode, FaRobot, FaMicrochip, FaWhatsapp, FaCheck, FaArrowLeft } from 'react-icons/fa';
import Header from '../../components/Header/Header';
import WhatsappButton from '../../components/WhatsappButton/WhatsappButton';
import { CONTACT } from '../../config/contact';
import '../../components/Sections/Sections.css';
import './Hire.css';

interface Offer { key: string; name: string; items: string[]; ideal: string }
interface Stat { value: string; label: string }
interface Step { name: string; desc: string }
interface Faq { q: string; a: string }

const offerIcons: Record<string, React.ComponentType> = { software: FaLaptopCode, ai: FaRobot, iot: FaMicrochip };

const waLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

const Hire: React.FC = () => {
  const { t, i18n } = useTranslation();
  const offers = t('hire.offers', { returnObjects: true }) as Offer[];
  const stats = t('hire.stats', { returnObjects: true }) as Stat[];
  const steps = t('hire.steps', { returnObjects: true }) as Step[];
  const faq = t('hire.faq', { returnObjects: true }) as Faq[];

  const [name, setName] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const previous = document.title;
    document.title = t('hire.pageTitle');
    return () => { document.title = previous; };
  }, [t, i18n.language]);

  const offerMessage = (offer: string) => `${t('hire.waIntro')}\n${t('hire.waService')}: ${offer}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [t('hire.waIntro')];
    if (name) lines.push(`${t('hire.waName')}: ${name}`);
    if (service) lines.push(`${t('hire.waService')}: ${service}`);
    if (message) lines.push(`${t('hire.waMessage')}: ${message}`);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="home">
      <Header minimal />
      <main className="home__main hire">
        <section className="section hire__hero">
          <p className="hire__kicker">{t('hire.kicker')}</p>
          <h1>{t('hire.title')}</h1>
          <p className="hire__subtitle">{t('hire.subtitle')}</p>
          <div className="hire__actions">
            <a className="btn btn--whatsapp" href={waLink(t('hire.waIntro'))} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> {t('hire.ctaPrimary')}
            </a>
            <Link className="btn btn--ghost" to="/">{t('hire.ctaSecondary')}</Link>
          </div>
          <p className="hire__badge"><FaCheck aria-hidden="true" /> {t('hire.badge')}</p>
        </section>

        <section className="section">
          <h2 className="section__title">{t('hire.offersTitle')}</h2>
          <div className="grid grid--3">
            {offers.map((o) => {
              const Icon = offerIcons[o.key] ?? FaLaptopCode;
              return (
                <article key={o.key} className="card-box offer-card">
                  <span className="project-card__icon" aria-hidden="true"><Icon /></span>
                  <h3>{o.name}</h3>
                  <p className="offer-card__label">{t('hire.deliverLabel')}</p>
                  <ul className="offer-card__list">
                    {o.items.map((it) => <li key={it}><FaCheck aria-hidden="true" /> {it}</li>)}
                  </ul>
                  <p className="offer-card__label">{t('hire.idealLabel')}</p>
                  <p>{o.ideal}</p>
                  <a className="btn btn--primary offer-card__cta" href={waLink(offerMessage(o.name))} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp aria-hidden="true" /> {t('hire.offerCta')}
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section">
          <h2 className="section__title">{t('hire.proofTitle')}</h2>
          <div className="card-box hire__case">
            <p className="tcc__label">{t('hire.caseLabel')}</p>
            <h3>{t('hire.caseHeadline')}</h3>
            <p>{t('hire.caseText')}</p>
          </div>
          <div className="grid grid--3 hire__stats">
            {stats.map((s) => (
              <div key={s.label} className="card-box hire__stat">
                <strong>{s.value}</strong>
                <span className="muted">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section__title">{t('hire.processTitle')}</h2>
          <ol className="grid grid--4 hire__steps">
            {steps.map((s, i) => (
              <li key={s.name} className="card-box">
                <span className="hire__step-number">{i + 1}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <h2 className="section__title">{t('hire.faqTitle')}</h2>
          <div className="hire__faq">
            {faq.map((f) => (
              <details key={f.q} className="card-box">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section" id="orcamento">
          <div className="card-box hire__form-box">
            <h2 className="section__title">{t('hire.formTitle')}</h2>
            <p className="section__subtitle">{t('hire.formText')}</p>
            <form className="hire__form" onSubmit={handleSubmit}>
              <label>
                {t('hire.formName')}
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label>
                {t('hire.formService')}
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">—</option>
                  {offers.map((o) => <option key={o.key} value={o.name}>{o.name}</option>)}
                  <option value={t('hire.formOther')}>{t('hire.formOther')}</option>
                </select>
              </label>
              <label className="hire__form-full">
                {t('hire.formMessage')}
                <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" className="btn btn--whatsapp hire__form-full">
                <FaWhatsapp aria-hidden="true" /> {t('hire.formSubmit')}
              </button>
            </form>
          </div>
          <p className="hire__back"><Link to="/"><FaArrowLeft aria-hidden="true" /> {t('hire.back')}</Link></p>
        </section>
      </main>

      <footer className="home__footer">
        <p>&copy; {new Date().getFullYear()} {t('footer.name')}. {t('footer.allRightsReserved')}</p>
      </footer>
      <WhatsappButton phoneNumber={CONTACT.whatsapp} />
    </div>
  );
};

export default Hire;
