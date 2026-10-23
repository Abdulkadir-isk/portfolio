import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './MobileNav.module.css';

interface MobileNavProps {
  onNavigate?: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    handleClose();
    if (onNavigate) {
      onNavigate();
    }
  };

  // Close on Escape and return focus to toggle button
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isOpen && event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // Handle desktop/mobile resize: automatically close menu when expanding to desktop viewport
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        handleClose();
      }
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [handleClose]);

  return (
    <div className={styles.mobileNavWrapper}>
      <button
        ref={toggleButtonRef}
        type="button"
        className={`${styles.toggleButton} ${isOpen ? styles.isOpen : ''}`}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        aria-label={isOpen ? t.nav.menuToggleCloseAria : t.nav.menuToggleOpenAria}
        onClick={handleToggle}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      <div
        id="mobile-nav-panel"
        className={styles.panel}
        hidden={!isOpen}
      >
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a
              href="#home"
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {t.nav.home}
            </a>
          </li>
          <li className={styles.navItem}>
            <a
              href="#about"
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {t.nav.about}
            </a>
          </li>
          <li className={styles.navItem}>
            <a
              href="#projects"
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {t.nav.projects}
            </a>
          </li>
          <li className={styles.navItem}>
            <a
              href="#experience"
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {t.nav.experience}
            </a>
          </li>
          <li className={styles.navItem}>
            <a
              href="#contact"
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {t.nav.contact}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
