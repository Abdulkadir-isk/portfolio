import React from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './LanguageSwitcher.module.css';

export const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageSelectorLabel}
      className={styles.group}
    >
      <span
        className={`${styles.sliderPill} ${locale === 'en' ? styles.sliderEn : ''}`}
        aria-hidden="true"
      />
      <button
        type="button"
        className={`${styles.button} ${locale === 'tr' ? styles.active : ''}`}
        aria-pressed={locale === 'tr'}
        aria-label={t.common.trLabel}
        onClick={() => setLocale('tr')}
      >
        TR
      </button>
      <button
        type="button"
        className={`${styles.button} ${locale === 'en' ? styles.active : ''}`}
        aria-pressed={locale === 'en'}
        aria-label={t.common.enLabel}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
    </div>
  );
};
