// src/pages/Home/Home.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/Header/Header';
import FounderCard from '../../components/FounderCard/FounderCard';
import Roles from '../../components/Sections/Roles';
import Experience from '../../components/Sections/Experience';
import ProjectsShowcase from '../../components/Sections/ProjectsShowcase';
import Skills from '../../components/Sections/Skills';
import Education from '../../components/Sections/Education';
import Academic from '../../components/Sections/Academic';
import Services from '../../components/Services/Services';
import About from '../../components/Sections/About';
import Contact from '../../components/Sections/Contact';
import WhatsappButton from '../../components/WhatsappButton/WhatsappButton';
import { CONTACT } from '../../config/contact';
import './Home.css';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="home">
      <a className="skip-link" href="#main">{t('nav.skip')}</a>
      <Header />

      <main id="main" className="home__main">
        <FounderCard />
        <Roles />
        <Experience />
        <ProjectsShowcase />
        <Skills />
        <Education />
        <Academic />
        <section id="services" className="section">
          <Services />
        </section>
        <About />
        <Contact />
      </main>

      <footer className="home__footer">
        <p>&copy; {new Date().getFullYear()} {t('footer.name')}. {t('footer.allRightsReserved')}</p>
      </footer>

      <WhatsappButton phoneNumber={CONTACT.whatsapp} />
    </div>
  );
};

export default Home;
