import React from 'react';
import { LanguageProvider } from './i18n/LanguageProvider';
import { useLanguage } from './i18n/useLanguage';
import { Header } from './components/Header/Header';
import { IntroSplash } from './components/IntroSplash/IntroSplash';
import { ScrollReveal } from './components/ScrollReveal/ScrollReveal';
import { Landing } from './sections/Landing/Landing';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';
import { Skills } from './sections/Skills/Skills';
import { Credentials } from './sections/Credentials/Credentials';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './components/Footer/Footer';

const PortfolioApp: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <IntroSplash />
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main-content">
        <Landing />
        <ScrollReveal>
          <Hero />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <Skills />
        </ScrollReveal>
        <ScrollReveal>
          <Credentials />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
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
