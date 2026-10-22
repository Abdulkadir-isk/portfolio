import React from 'react';
import { LanguageProvider } from './i18n/LanguageProvider';
import { useLanguage } from './i18n/useLanguage';
import { Header } from './components/Header/Header';
import { Hero } from './sections/Hero/Hero';
import { TechStrip } from './sections/TechStrip/TechStrip';
import { Projects } from './sections/Projects/Projects';

const PortfolioApp: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <TechStrip />
        <Projects />
      </main>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
};

export default App;
