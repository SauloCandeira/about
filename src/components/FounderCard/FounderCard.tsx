// FounderCard.tsx — apresentação principal (hero)
import React from 'react';
import './FounderCard.css';
import img from '../../assets/SauloCandeira.jpg';
import { useTranslation } from 'react-i18next';
import { FaLinkedin, FaGithub, FaFilePdf, FaMapMarkerAlt } from 'react-icons/fa';
import { CONTACT } from '../../config/contact';

const FounderCard: React.FC = () => {
    const { t, i18n } = useTranslation();
    const highlights = t('founderCard.highlights', { returnObjects: true }) as string[];

    // Currículo em PDF conforme o idioma
    const resumeFile = `${import.meta.env.BASE_URL}${
        i18n.language.startsWith('pt')
            ? 'curriculo-saulo-candeira-pt.pdf'
            : 'resume-saulo-candeira-en.pdf'
    }`;

    return (
        <section id="top" className="hero">
            <img src={img} alt={t('founderCard.name')} className="hero__image" />
            <div className="hero__info">
                <h1>{t('founderCard.name')}</h1>
                <p className="hero__position">{t('founderCard.position')}</p>
                <p className="hero__location"><FaMapMarkerAlt aria-hidden="true" /> {t('founderCard.location')}</p>
                <p className="hero__description">{t('founderCard.description')}</p>
                <ul className="hero__highlights">
                    {highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="hero__actions">
                    <a href={resumeFile} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                        <FaFilePdf aria-hidden="true" /> {t('founderCard.socialLinks.resume')}
                    </a>
                    <a href="#contact" className="btn btn--ghost">{t('founderCard.socialLinks.contact')}</a>
                    <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--icon" aria-label="LinkedIn">
                        <FaLinkedin aria-hidden="true" />
                    </a>
                    <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn btn--icon" aria-label="GitHub">
                        <FaGithub aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FounderCard;
