import React from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './TechStrip.module.css';

export const TechStrip: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.stripSection} aria-label={t.techStrip.label}>
      <div className="container">
        <ul className={styles.list}>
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
          </li>

          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#20202D" stroke="#A78BFA" strokeWidth="1.5" />
                <path d="M6 8.5H12M9 8.5V16" stroke="#EDE9FE" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M14 14.5C14.5 15.5 15.5 16 16.8 16C18 16 19 15.2 19 14.2C19 12.8 17.5 12.4 16.2 12C15 11.6 14.2 11 14.2 9.8C14.2 8.8 15.2 8 16.5 8C17.6 8 18.5 8.5 18.8 9.5" stroke="#EDE9FE" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <span className={styles.label}>TypeScript</span>
          </li>

          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" stroke="#5EEAD4" strokeWidth="1.6" fill="#102A2A" strokeLinejoin="round" />
                <path d="M12 7.5V16.5M8 10L12 12L16 10" stroke="#5EEAD4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className={styles.label}>Node.js</span>
          </li>

          <li className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.8 2C8.5 2 6.5 3.4 6.5 5.5V7H12.5V8.5H4.5C2.5 8.5 1 10.2 1 12.5C1 14.8 2.2 16.2 4.5 16.2H6V14.5C6 12.8 7.5 11.5 9.2 11.5H14.5C16.2 11.5 17.5 10.2 17.5 8.5V5.5C17.5 3.4 15.2 2 11.8 2ZM9.5 4C10.1 4 10.5 4.4 10.5 5C10.5 5.6 10.1 6 9.5 6C8.9 6 8.5 5.6 8.5 5C8.5 4.4 8.9 4 9.5 4Z" fill="#A78BFA" />
                <path d="M12.2 22C15.5 22 17.5 20.6 17.5 18.5V17H11.5V15.5H19.5C21.5 15.5 23 13.8 23 11.5C23 9.2 21.8 7.8 19.5 7.8H18V9.5C18 11.2 16.5 12.5 14.8 12.5H9.5C7.8 12.5 6.5 13.8 6.5 15.5V18.5C6.5 20.6 8.8 22 12.2 22ZM14.5 20C13.9 20 13.5 19.6 13.5 19C13.5 18.4 13.9 18 14.5 18C15.1 18 15.5 18.4 15.5 19C15.5 19.6 15.1 20 14.5 20Z" fill="#5EEAD4" />
              </svg>
            </span>
            <span className={styles.label}>Python</span>
          </li>
        </ul>
      </div>
    </section>
  );
};
