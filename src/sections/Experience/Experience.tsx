import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Experience.module.css';

export const Experience: React.FC = () => {
  const { t } = useLanguage();

  const orgConfigMap = [
    {
      group: portfolioData.experience[0], // Software Persona
      orgI18n: t.experience.organizations.softwarePersona,
      rolesI18n: [t.experience.organizations.softwarePersona.roles.intern],
    },
    {
      group: portfolioData.experience[1], // Huawei Student Developers (HSD) İnönü
      orgI18n: t.experience.organizations.hsd,
      rolesI18n: [
        t.experience.organizations.hsd.roles.vp,
        t.experience.organizations.hsd.roles.member,
      ],
    },
    {
      group: portfolioData.experience[2], // Habitat Association
      orgI18n: t.experience.organizations.habitat,
      rolesI18n: [
        t.experience.organizations.habitat.roles.ai,
        t.experience.organizations.habitat.roles.scratch,
      ],
    },
  ];

  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-heading">
      <div className="container">
        <h2 id="experience-heading" className={styles.sectionTitle}>
          {t.experience.title}
        </h2>

        <div className={styles.groupList}>
          {orgConfigMap.map(({ group, orgI18n, rolesI18n }) => {
            const hasMultiple = group.roles.length > 1;

            return (
              <article key={group.id} className={styles.orgCard} aria-labelledby={`org-heading-${group.id}`}>
                <div className={styles.orgHeader}>
                  <h3 id={`org-heading-${group.id}`} className={styles.orgName}>
                    <svg
                      className={styles.orgIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 21H21M5 21V7L13 3V21M19 21V11L13 7M9 9V9.01M9 13V13.01M9 17V17.01"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{orgI18n.name}</span>
                  </h3>
                </div>

                <div className={`${styles.rolesWrapper} ${hasMultiple ? styles.hasMultipleRoles : ''}`}>
                  {group.roles.map((roleData, idx) => {
                    const roleI18n = rolesI18n[idx];

                    return (
                      <div key={roleData.id} className={styles.roleItem}>
                        <div className={styles.roleHeader}>
                          <h4 className={styles.roleTitle}>{roleI18n.title}</h4>
                          <div className={styles.roleMeta}>
                            <span className={styles.dateBadge}>{roleI18n.dates}</span>
                            <span className={styles.locationText}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M12 21C16 16.5 19 13.5 19 9.5C19 5.35786 15.866 2 12 2C8.13401 2 5 5.35786 5 9.5C5 13.5 8 16.5 12 21Z" stroke="currentColor" strokeWidth="1.5" />
                                <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                              </svg>
                              {roleI18n.location}
                            </span>
                            {roleData.certificateUrl && (
                              <a
                                href={roleData.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.certificateLink}
                                aria-label={`${orgI18n.name} ${roleI18n.title} ${t.experience.certificateLabel}`}
                              >
                                <span>{t.experience.certificateLabel}</span>
                                <span aria-hidden="true">↗</span>
                              </a>
                            )}
                          </div>
                        </div>

                        <ul className={styles.bulletList}>
                          {roleI18n.bullets.map((bullet, bulletIdx) => (
                            <li key={bulletIdx} className={styles.bulletItem}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
