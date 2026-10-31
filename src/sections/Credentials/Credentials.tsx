import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Credentials.module.css';

type CredentialTab = 'education' | 'certifications' | 'activities';

const TAB_ORDER: CredentialTab[] = ['education', 'certifications', 'activities'];

export const Credentials: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<CredentialTab>('education');
  const tabNavRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<CredentialTab, HTMLButtonElement | null>>>({});

  const scrollTabIntoBar = useCallback((tab: CredentialTab) => {
    const navEl = tabNavRef.current;
    const btnEl = tabRefs.current[tab];
    if (!navEl || !btnEl) return;
    if (navEl.scrollWidth <= navEl.clientWidth) return;

    const navRect = navEl.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();
    const pad = 8;

    if (btnRect.left < navRect.left + pad) {
      navEl.scrollBy({
        left: btnRect.left - navRect.left - pad,
        behavior: 'smooth',
      });
    } else if (btnRect.right > navRect.right - pad) {
      navEl.scrollBy({
        left: btnRect.right - navRect.right + pad,
        behavior: 'smooth',
      });
    }
  }, []);

  const selectTab = useCallback(
    (tab: CredentialTab) => {
      setActiveTab(tab);
      scrollTabIntoBar(tab);
    },
    [scrollTabIntoBar]
  );

  useEffect(() => {
    const handleSelectTab = (event: Event) => {
      const customEvent = event as CustomEvent<CredentialTab>;
      if (customEvent.detail && TAB_ORDER.includes(customEvent.detail)) {
        selectTab(customEvent.detail);
      }
    };

    window.addEventListener('portfolio:select-credential-tab', handleSelectTab);
    return () => {
      window.removeEventListener('portfolio:select-credential-tab', handleSelectTab);
    };
  }, [selectTab]);

  const certificates = [
    {
      id: 'software-persona-cert',
      ...t.credentials.certificationsPanel.items.softwarePersona,
      url: 'https://drive.google.com/file/d/1PsseSXCXhERdnGlzrh2uisRwcgqTEI1Z/view?usp=sharing',
    },
    {
      id: 'hsd-cert',
      ...t.credentials.certificationsPanel.items.hsd,
      url: 'https://drive.google.com/file/d/1QnSxMV8oafL-ZgGMD-8F9xJY7cQfu3UZ/view?usp=sharing',
    },
    {
      id: 'habitat-cert',
      ...t.credentials.certificationsPanel.items.habitat,
      url: 'https://drive.google.com/file/d/18HX3zk32nXhYt-qnnYDVINKEhJ-bKM9L/view?usp=sharing',
    },
  ];

  const activityOrganizations = [
    {
      id: 'hsd',
      name: t.experience.organizations.hsd.name,
      location: t.credentials.activitiesPanel.hsdLocation,
      roles: [
        { id: 'hsd-vp', ...t.experience.organizations.hsd.roles.vp },
        { id: 'hsd-member', ...t.experience.organizations.hsd.roles.member },
      ],
    },
    {
      id: 'habitat',
      name: t.experience.organizations.habitat.name,
      location: t.credentials.activitiesPanel.habitatLocation,
      roles: [
        { id: 'habitat-ai', ...t.experience.organizations.habitat.roles.ai },
        { id: 'habitat-scratch', ...t.experience.organizations.habitat.roles.scratch },
      ],
    },
  ];

  const activityRoleCount = activityOrganizations.reduce(
    (sum, org) => sum + org.roles.length,
    0
  );

  const activitiesBadgeTemplate =
    activityRoleCount === 1
      ? t.credentials.tabs.activitiesRoleSingular
      : t.credentials.tabs.activitiesRolePlural;
  const activitiesBadgeText = activitiesBadgeTemplate.replace(
    '{count}',
    String(activityRoleCount)
  );

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (idx + 1) % TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    }
    if (nextIdx !== null) {
      const nextTab = TAB_ORDER[nextIdx];
      selectTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  const edu = t.credentials.educationPanel;

  return (
    <section id="credentials" className={styles.credentialsSection} aria-labelledby="credentials-heading">
      <span
        id="experience"
        style={{ position: 'absolute', top: 0, left: 0, height: 1, width: 1, opacity: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      />
      <div className="container">
        <div className={styles.headerRow} data-reveal-step="1">
          <div className={styles.headerText}>
            <div className={styles.preTitle}>{t.credentials.preTitle}</div>
            <h2 id="credentials-heading" className={styles.sectionTitle}>
              {t.credentials.title}
            </h2>
            <p className={styles.sectionSubtitle}>
              {t.credentials.subtitle}
            </p>
          </div>

          {/* Tab Navigation */}
          <div
            ref={tabNavRef}
            className={styles.tabNav}
            role="tablist"
            aria-label={t.credentials.tabsAriaLabel}
          >
            <button
              ref={(el) => {
                tabRefs.current.education = el;
              }}
              type="button"
              role="tab"
              id="tab-edu"
              aria-selected={activeTab === 'education'}
              aria-controls="panel-edu"
              tabIndex={activeTab === 'education' ? 0 : -1}
              className={`${styles.tabBtn} ${activeTab === 'education' ? styles.activeTab : ''}`}
              onClick={() => selectTab('education')}
              onKeyDown={(e) => handleTabKeyDown(e, 0)}
            >
              <span>{t.credentials.tabs.education}</span>
              <span className={styles.tabBadge}>{t.credentials.tabs.educationBadge}</span>
            </button>

            <button
              ref={(el) => {
                tabRefs.current.certifications = el;
              }}
              type="button"
              role="tab"
              id="tab-certs"
              aria-selected={activeTab === 'certifications'}
              aria-controls="panel-certs"
              tabIndex={activeTab === 'certifications' ? 0 : -1}
              className={`${styles.tabBtn} ${activeTab === 'certifications' ? styles.activeTab : ''}`}
              onClick={() => selectTab('certifications')}
              onKeyDown={(e) => handleTabKeyDown(e, 1)}
            >
              <span>{t.credentials.tabs.certifications}</span>
              <span className={styles.tabBadge}>{certificates.length}</span>
            </button>

            <button
              ref={(el) => {
                tabRefs.current.activities = el;
              }}
              type="button"
              role="tab"
              id="tab-acts"
              aria-selected={activeTab === 'activities'}
              aria-controls="panel-acts"
              tabIndex={activeTab === 'activities' ? 0 : -1}
              className={`${styles.tabBtn} ${activeTab === 'activities' ? styles.activeTab : ''}`}
              onClick={() => selectTab('activities')}
              onKeyDown={(e) => handleTabKeyDown(e, 2)}
            >
              <span>{t.credentials.tabs.activities}</span>
              <span className={styles.tabBadge}>{activitiesBadgeText}</span>
            </button>
          </div>
        </div>

        {/* Panel Content */}
        <div key={activeTab} className={styles.panelContainer} data-reveal-step="2">
          {/* TAB 1: EĞİTİM */}
          {activeTab === 'education' && (
            <div id="panel-edu" role="tabpanel" aria-labelledby="tab-edu" className={styles.educationGrid}>
              <div className={styles.eduCard}>
                <span className={styles.eduCardLabel}>{edu.degreeLabel}</span>
                <h3 className={styles.eduTitle}>{edu.degreeTitle}</h3>
                <div className={styles.eduMetaRow}>
                  <span className={styles.eduSchool}>{edu.university}</span>
                  <span>•</span>
                  <span>{edu.dates}</span>
                  <span>•</span>
                  <span>{edu.location}</span>
                </div>
                <p className={styles.eduFocus}>{edu.focus}</p>
              </div>

              <div className={styles.eduCard}>
                <span className={styles.eduCardLabel}>{edu.coursesLabel}</span>
                <h3 className={styles.eduTitle}>{edu.coursesTitle}</h3>
                <div className={styles.coursesGrid} aria-label={edu.coursesAria}>
                  {edu.courses.map((course) => (
                    <span key={course} className={styles.coursePill}>
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SERTİFİKALAR */}
          {activeTab === 'certifications' && (
            <div id="panel-certs" role="tabpanel" aria-labelledby="tab-certs" className={styles.certList}>
              {certificates.map((cert) => (
                <article key={cert.id} className={styles.certItem}>
                  <div className={styles.certMainInfo}>
                    <span className={styles.certOrg}>{cert.org}</span>
                    <h3 className={styles.certTitle}>{cert.title}</h3>
                    <span className={styles.certDates}>{cert.date}</span>
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certActionBtn}
                    aria-label={`${cert.title} - ${t.credentials.certificationsPanel.viewButton} (Google Drive)`}
                  >
                    <span>{t.credentials.certificationsPanel.viewButton}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}

              {/* Clean Empty State / Upcoming slot */}
              <div className={styles.emptySlotCard}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="12" y1="9" x2="12" y2="15" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                </svg>
                <span>{t.credentials.certificationsPanel.emptyState}</span>
              </div>
            </div>
          )}

          {/* TAB 3: TOPLULUK AKTİVİTELERİ */}
          {activeTab === 'activities' && (
            <div id="panel-acts" role="tabpanel" aria-labelledby="tab-acts" className={styles.activityList}>
              {activityOrganizations.map((org) => (
                <article key={org.id} className={styles.activityCard}>
                  <div className={styles.activityOrgHeader}>
                    <h3 className={styles.activityOrgName}>{org.name}</h3>
                    <span className={styles.activityLocation}>{org.location}</span>
                  </div>

                  {org.roles.map((role, roleIdx) => (
                    <div
                      key={role.id}
                      className={`${styles.roleBlock} ${roleIdx > 0 ? styles.roleBlockSpaced : ''}`}
                    >
                      <div className={styles.roleHeaderRow}>
                        <span className={styles.roleTitle}>{role.title}</span>
                        <span className={styles.roleDates}>{role.dates}</span>
                      </div>
                      <ul className={styles.bulletsList}>
                        {role.bullets.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className={styles.bulletItem}>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
