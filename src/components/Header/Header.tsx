import React from 'react';
import './Header.css';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

interface HeaderProps { minimal?: boolean }

const Header: React.FC<HeaderProps> = ({ minimal = false }) => {
  const { t } = useTranslation();
  const links = ['roles', 'experience', 'projects', 'education', 'academic', 'services', 'contact'];

  return (
    <header className="header">
      <a href={minimal ? import.meta.env.BASE_URL : '#top'} className="header__text">Saulo Candeira</a>
      {!minimal && (
      <nav className="header__nav" aria-label="Menu">
        <ul className="header__nav-list">
          {links.map((id) => (
            <li key={id} className="header__nav-item">
              <a href={`#${id}`} className="header__nav-link">{t(`nav.${id}`)}</a>
            </li>
          ))}
        </ul>
      </nav>
      )}
      <LanguageSwitcher />
    </header>
  );
};

export default Header;
