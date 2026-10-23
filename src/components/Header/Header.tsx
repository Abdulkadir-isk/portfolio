import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import { MobileNav } from '../MobileNav/MobileNav';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const { t } = useLanguage();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.brand} aria-label={portfolioData.name}>
          {portfolioData.initials}
        </a>

        <div className={styles.desktopNav}>
          <nav aria-label="Main Navigation">
            <ul className={styles.navList}>
              <li>
                <a href="#home" className={styles.navLink}>
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className={styles.navLink}>
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#projects" className={styles.navLink}>
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#experience" className={styles.navLink}>
                  {t.nav.experience}
                </a>
              </li>
              <li>
                <a href="#contact" className={styles.navLink}>
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};
