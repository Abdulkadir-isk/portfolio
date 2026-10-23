import React from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './TechStrip.module.css';

export const TechStrip: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.stripSection} aria-label={t.techStrip.label}>
      <div className="container">
        <ul className={styles.list}>
          {/* Python - Core */}
          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.8 2C8.5 2 6.5 3.4 6.5 5.5V7H12.5V8.5H4.5C2.5 8.5 1 10.2 1 12.5C1 14.8 2.2 16.2 4.5 16.2H6V14.5C6 12.8 7.5 11.5 9.2 11.5H14.5C16.2 11.5 17.5 10.2 17.5 8.5V5.5C17.5 3.4 15.2 2 11.8 2ZM9.5 4C10.1 4 10.5 4.4 10.5 5C10.5 5.6 10.1 6 9.5 6C8.9 6 8.5 5.6 8.5 5C8.5 4.4 8.9 4 9.5 4Z" fill="#A78BFA" />
                <path d="M12.2 22C15.5 22 17.5 20.6 17.5 18.5V17H11.5V15.5H19.5C21.5 15.5 23 13.8 23 11.5C23 9.2 21.8 7.8 19.5 7.8H18V9.5C18 11.2 16.5 12.5 14.8 12.5H9.5C7.8 12.5 6.5 13.8 6.5 15.5V18.5C6.5 20.6 8.8 22 12.2 22ZM14.5 20C13.9 20 13.5 19.6 13.5 19C13.5 18.4 13.9 18 14.5 18C15.1 18 15.5 18.4 15.5 19C15.5 19.6 15.1 20 14.5 20Z" fill="#5EEAD4" />
              </svg>
            </span>
            <span className={styles.label}>Python</span>
            <span className={`${styles.statusBadge} ${styles.coreBadge}`}>
              {t.techStrip.coreBadge}
            </span>
          </li>

          {/* Java - Core */}
          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 19C7 20 17 20 20 19" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M5 10C5 14.5 7.5 17 12 17C16.5 17 19 14.5 19 10H5Z" stroke="#5EEAD4" strokeWidth="1.6" fill="rgba(94, 234, 212, 0.1)" strokeLinejoin="round" />
                <path d="M19 11C20.5 11 21.5 12 21.5 13C21.5 14.2 20.2 15 19 15" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 3C9 5 11 6 11 8" stroke="#DDD6FE" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M13 3C13 5 15 6 15 8" stroke="#DDD6FE" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <span className={styles.label}>Java</span>
            <span className={`${styles.statusBadge} ${styles.coreBadge}`}>
              {t.techStrip.coreBadge}
            </span>
          </li>

          {/* React - Learning */}
          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="2.2" fill="#5EEAD4" />
                <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#A78BFA" strokeWidth="1.5" transform="rotate(0 12 12)" />
                <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#A78BFA" strokeWidth="1.5" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#A78BFA" strokeWidth="1.5" transform="rotate(120 12 12)" />
              </svg>
            </span>
            <span className={styles.label}>React</span>
            <span className={`${styles.statusBadge} ${styles.learningBadge}`}>
              {t.techStrip.learningBadge}
            </span>
          </li>

          {/* SQL - Learning */}
          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#A78BFA" strokeWidth="1.6" fill="rgba(167, 139, 250, 0.15)" />
                <path d="M4 6V12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12V6" stroke="#A78BFA" strokeWidth="1.6" />
                <path d="M4 12V18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18V12" stroke="#5EEAD4" strokeWidth="1.6" />
              </svg>
            </span>
            <span className={styles.label}>SQL</span>
            <span className={`${styles.statusBadge} ${styles.learningBadge}`}>
              {t.techStrip.learningBadge}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
};
