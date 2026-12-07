import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { CONTACT } from '../../config/contact';
import './Sections.css';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const links = [
    { href: `mailto:${CONTACT.email}`, label: t('contact.email'), value: CONTACT.email, Icon: FaEnvelope },
    { href: `https://wa.me/${CONTACT.whatsapp}`, label: t('contact.whatsapp'), value: CONTACT.phoneDisplay, Icon: FaWhatsapp },
    { href: CONTACT.linkedin, label: t('contact.linkedin'), value: 'linkedin.com/in/saulocandeira', Icon: FaLinkedin },
    { href: CONTACT.github, label: t('contact.github'), value: 'github.com/SauloCandeira', Icon: FaGithub },
  ];

  return (
    <section id="contact" className="section">
      <h2 className="section__title">{t('contact.title')}</h2>
      <p className="section__subtitle">{t('contact.text')}</p>
      <div className="grid grid--4">
        {links.map(({ href, label, value, Icon }) => (
          <a key={label} className="card-box contact-card" href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" className="contact-card__icon" />
            <strong>{label}</strong>
            <span className="muted">{value}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
