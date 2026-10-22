import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import styles from './Projects.module.css';

export const Projects: React.FC = () => {
  const { t } = useLanguage();

  const allProjectsTarget = portfolioData.allProjectsUrl || portfolioData.githubUrl;

  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-heading">
      <div className="container">
        <div className={styles.headerRow}>
          <h2 id="projects-heading" className={styles.sectionTitle}>
            {t.projects.title}
          </h2>

          {allProjectsTarget ? (
            <a
              href={allProjectsTarget}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.allProjectsLink}
            >
              <span>{t.projects.allProjects}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span
              className={styles.allProjectsDisabled}
              aria-disabled="true"
              title={t.projects.allProjectsDisabledTooltip}
            >
              <span>{t.projects.allProjects}</span>
              <span aria-hidden="true">↗</span>
            </span>
          )}
        </div>

        <div className={styles.grid}>
          {portfolioData.projects.map((project, index) => {
            const previewType = index === 0 ? 'analytics' : 'tasks';
            const localizedItem = index === 0 ? t.projects.items.analytics : t.projects.items.tasks;

            return (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={localizedItem.title}
                description={localizedItem.description}
                technologies={project.technologies}
                sampleBadgeText={t.projects.sampleBadge}
                viewButtonText={t.projects.viewProject}
                disabledTooltipText={t.projects.viewProjectDisabledTooltip}
                demoUrl={project.demoUrl}
                repoUrl={project.repoUrl}
                isSample={project.isSample}
                previewType={previewType}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
