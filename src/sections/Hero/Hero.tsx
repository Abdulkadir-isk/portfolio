import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import { TechIcon, type TechKey } from '../../components/TechIcon/TechIcon';
import styles from './Hero.module.css';

type CredentialTargetTab = 'education' | 'certifications' | 'activities';

const CORE_TECHS: Array<{ id: TechKey; label: string }> = [
  { id: 'python', label: 'Python' },
  { id: 'java', label: 'Java' },
  { id: 'kotlin', label: 'Kotlin' },
];

const LEARNING_TECHS: Array<{ id: TechKey; label: string }> = [
  { id: 'react', label: 'React' },
  { id: 'sql', label: 'SQL' },
];

function selectCredentialTab(tab: CredentialTargetTab): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<CredentialTargetTab>('portfolio:select-credential-tab', {
        detail: tab,
      })
    );
  }
}

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const greeting = t.hero.greetingTemplate.replace('{name}', portfolioData.name);
  const { metrics, quickLinks, techOverview, highlights } = t.hero;

  return (
    <section id="intro" className={styles.hero} aria-labelledby="intro-heading">
      <div className={styles.heroAmbient} aria-hidden="true" />

      <div className="container">
        {/* Step 1: Eyebrow, Availability Badge & Section Headline */}
        <div className={styles.headerBlock} data-reveal-step="1">
          <div className={styles.eyebrowRow}>
            <span className={styles.preTitle}>{t.hero.preTitle}</span>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span className={styles.badgeText}>{t.hero.availability}</span>
            </div>
          </div>

          <h2 id="intro-heading" className={styles.headline}>
            {t.hero.headline}
          </h2>
        </div>

        {/* Step 2: Reference-Inspired Profile Photo + Personal Introduction Grid */}
        <div className={styles.profileGrid} data-reveal-step="2">
          <div className={styles.photoColumn}>
            <div className={styles.photoWrapper}>
              <div className={styles.photoBackdropGlow} aria-hidden="true" />
              <div className={styles.photoFrame}>
                <img
                  src="/profile.jpg"
                  alt={t.hero.photoAlt}
                  className={styles.photoImg}
                  loading="eager"
                  decoding="async"
                  width="232"
                  height="232"
                />
              </div>
            </div>
          </div>

          <div className={styles.bioColumn}>
            <div className={styles.identityLine}>
              <span className={styles.greetingName}>{greeting}</span>
              <span className={styles.rolePill}>{t.hero.role}</span>
            </div>

            {/* Real Snapshot Facts */}
            <dl className={styles.metricsRow}>
              <div className={styles.metricItem}>
                <dt className={styles.metricLabel}>{metrics.education.label}</dt>
                <dd className={styles.metricValue}>{metrics.education.value}</dd>
              </div>
              <div className={styles.metricItem}>
                <dt className={styles.metricLabel}>{metrics.research.label}</dt>
                <dd className={styles.metricValue}>{metrics.research.value}</dd>
              </div>
              <div className={styles.metricItem}>
                <dt className={styles.metricLabel}>{metrics.experience.label}</dt>
                <dd className={styles.metricValue}>{metrics.experience.value}</dd>
              </div>
            </dl>

            {/* Concise Relocated Biography */}
            <div className={styles.bioTextGroup}>
              {t.hero.bioParagraphs.map((paragraph, idx) => (
                <p key={idx} className={styles.bioParagraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Primary Actions */}
            <div className={styles.ctaGroup}>
              <a href="#projects" className={styles.primaryCta}>
                <span>{t.hero.viewProjects}</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
              <a href="#contact" className={styles.secondaryCta}>
                <span>{t.hero.contact}</span>
              </a>
            </div>

            {/* Direct Section & Credential Tab Links */}
            <div className={styles.quickLinksRow}>
              <span className={styles.quickLinksLabel}>{quickLinks.label}</span>
              <div className={styles.quickLinksList}>
                <a
                  href="#credentials"
                  className={styles.quickLink}
                  onClick={() => selectCredentialTab('education')}
                >
                  {quickLinks.education}
                </a>
                <span className={styles.quickLinkDot} aria-hidden="true">
                  ·
                </span>
                <a
                  href="#credentials"
                  className={styles.quickLink}
                  onClick={() => selectCredentialTab('certifications')}
                >
                  {quickLinks.certifications}
                </a>
                <span className={styles.quickLinkDot} aria-hidden="true">
                  ·
                </span>
                <a
                  href="#credentials"
                  className={styles.quickLink}
                  onClick={() => selectCredentialTab('activities')}
                >
                  {quickLinks.activities}
                </a>
                <span className={styles.quickLinkDot} aria-hidden="true">
                  ·
                </span>
                <a href="#skills" className={styles.quickLink}>
                  {quickLinks.skills}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Featured Skills, Learning Stack & Focus Areas */}
        <div className={styles.techStripPanel} data-reveal-step="3">
          <div className={styles.techGroup}>
            <span className={styles.techGroupTitle}>{techOverview.coreTitle}</span>
            <ul className={styles.techChipList} aria-label={techOverview.coreTitle}>
              {CORE_TECHS.map((item) => (
                <li key={item.id} className={styles.techChip}>
                  <TechIcon tech={item.id} uid={`hero-${item.id}`} size={18} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.techGroup}>
            <span className={styles.techGroupTitle}>{techOverview.learningTitle}</span>
            <ul className={styles.techChipList} aria-label={techOverview.learningTitle}>
              {LEARNING_TECHS.map((item) => (
                <li key={item.id} className={styles.techChip}>
                  <TechIcon tech={item.id} uid={`hero-${item.id}`} size={18} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.techGroup}>
            <span className={styles.techGroupTitle}>{techOverview.interestsTitle}</span>
            <ul className={styles.techChipList} aria-label={techOverview.interestsTitle}>
              {techOverview.interestsItems.map((interest) => (
                <li key={interest} className={styles.interestChip}>
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Step 4: Compact Info / Feature Cards */}
        <div className={styles.featureCardsGrid} data-reveal-step="4">
          <a href="#projects" className={styles.featureCard}>
            <div className={styles.featureCardTop}>
              <span className={styles.featureLabel}>{highlights.research.label}</span>
              <span className={`${styles.featureBadge} ${styles.featureBadgeAccent}`}>
                {highlights.research.badge}
              </span>
            </div>
            <h3 className={styles.featureTitle}>{highlights.research.title}</h3>
            <p className={styles.featureDesc}>{highlights.research.description}</p>
          </a>

          <a
            href="#credentials"
            className={styles.featureCard}
            onClick={() => selectCredentialTab('education')}
          >
            <div className={styles.featureCardTop}>
              <span className={styles.featureLabel}>{highlights.education.label}</span>
              <span className={styles.featureBadge}>{highlights.education.badge}</span>
            </div>
            <h3 className={styles.featureTitle}>{highlights.education.title}</h3>
            <p className={styles.featureDesc}>{highlights.education.description}</p>
          </a>

          <a
            href="#credentials"
            className={styles.featureCard}
            onClick={() => selectCredentialTab('activities')}
          >
            <div className={styles.featureCardTop}>
              <span className={styles.featureLabel}>{highlights.community.label}</span>
              <span className={styles.featureBadge}>{highlights.community.badge}</span>
            </div>
            <h3 className={styles.featureTitle}>{highlights.community.title}</h3>
            <p className={styles.featureDesc}>{highlights.community.description}</p>
          </a>
        </div>
      </div>
    </section>
  );
};
