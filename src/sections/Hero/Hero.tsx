import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const greeting = t.hero.greetingTemplate.replace('{name}', portfolioData.name);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroAmbient} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span className={styles.badgeText}>{t.hero.availability}</span>
          </div>

          <h1 className={styles.title}>{greeting}</h1>
          <span className={styles.role}>{t.hero.role}</span>
          <p className={styles.intro}>{t.hero.intro}</p>

          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.primaryCta}>
              <span>{t.hero.viewProjects}</span>
              <span className={styles.ctaArrow} aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className={styles.secondaryCta}>
              <span>{t.hero.contact}</span>
            </a>
          </div>
        </div>

        <div className={styles.artContainer}>
          <div className={styles.artWrapper}>
            <div className={styles.artBackdropGlow} aria-hidden="true" />
            <svg
              className={styles.artSvg}
              viewBox="0 0 420 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="purpleRibbon1" x1="80" y1="60" x2="340" y2="360" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EDE9FE" stopOpacity="0.95" />
                  <stop offset="25%" stopColor="#DDD6FE" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.85" />
                  <stop offset="85%" stopColor="#7C3AED" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.95" />
                </linearGradient>

                <linearGradient id="purpleRibbon2" x1="360" y1="80" x2="60" y2="340" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.85" />
                  <stop offset="70%" stopColor="#6D28D9" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#2E1065" stopOpacity="0.95" />
                </linearGradient>

                <linearGradient id="purpleRibbon3" x1="120" y1="360" x2="300" y2="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2E1065" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#7C3AED" stopOpacity="0.85" />
                  <stop offset="80%" stopColor="#A78BFA" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.95" />
                </linearGradient>

                <linearGradient id="specularGlow" x1="100" y1="80" x2="320" y2="300" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                  <stop offset="45%" stopColor="#DDD6FE" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>

                <filter id="softKnotGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Ambient rear depth shadow curves */}
              <path
                d="M125 105 C75 155, 65 245, 115 295 C165 345, 255 335, 305 285 C355 235, 345 145, 290 100"
                stroke="url(#purpleRibbon2)"
                strokeWidth="42"
                strokeLinecap="round"
                opacity="0.5"
              />

              {/* Secondary loop underneath */}
              <path
                d="M150 130 C110 180, 105 250, 155 290 C205 330, 275 320, 310 265 C345 210, 320 140, 260 110"
                stroke="url(#purpleRibbon3)"
                strokeWidth="38"
                strokeLinecap="round"
                opacity="0.75"
              />

              {/* Main interlocking twisted knot geometry */}
              <path
                d="M210 65 C280 65, 350 120, 350 195 C350 270, 285 345, 210 345 C135 345, 70 270, 70 195 C70 125, 135 65, 210 65 Z"
                stroke="url(#purpleRibbon1)"
                strokeWidth="40"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#softKnotGlow)"
              />

              {/* Interlaced crossing ribbon segment */}
              <path
                d="M135 125 C175 75, 245 75, 285 125 C325 175, 325 245, 275 285 C225 325, 155 315, 120 275 C85 235, 95 175, 145 135"
                stroke="url(#purpleRibbon2)"
                strokeWidth="36"
                strokeLinecap="round"
              />

              {/* Central looping helix */}
              <path
                d="M175 160 C210 130, 260 150, 260 195 C260 240, 210 265, 175 230 C150 205, 150 180, 175 160 Z"
                stroke="url(#purpleRibbon1)"
                strokeWidth="28"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Fine specular highlights */}
              <path
                d="M205 68 C275 68, 340 120, 342 190"
                stroke="url(#specularGlow)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M142 128 C180 85, 242 85, 280 125"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.55"
              />
              <path
                d="M125 275 C165 315, 225 320, 270 282"
                stroke="url(#specularGlow)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M185 162 C215 138, 250 152, 252 190"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
