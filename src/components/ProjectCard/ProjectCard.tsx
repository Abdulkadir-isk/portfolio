import React from 'react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  statusBadgeText?: string;
  sampleBadgeText?: string;
  viewButtonText?: string;
  disabledTooltipText?: string;
  demoUrl?: string;
  repoUrl?: string;
  isSample?: boolean;
  previewType: 'portfolio' | 'research';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  description,
  technologies,
  statusBadgeText,
  sampleBadgeText,
  viewButtonText,
  demoUrl,
  repoUrl,
  isSample,
  previewType,
}) => {
  const activeLink = demoUrl || repoUrl;

  return (
    <article className={styles.card} aria-labelledby={`project-title-${id}`}>
      <div className={styles.previewContainer}>
        {previewType === 'portfolio' ? (
          <svg
            className={styles.previewSvg}
            viewBox="0 0 480 270"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            {/* Background & Window Frame */}
            <rect width="480" height="270" fill="#13111C" />
            <rect x="18" y="14" width="444" height="242" rx="10" fill="#181524" stroke="#2D283E" strokeWidth="1.2" />

            {/* Window Header Bar */}
            <line x1="18" y1="46" x2="462" y2="46" stroke="#2D283E" strokeWidth="1.2" />
            <circle cx="34" cy="30" r="4" fill="#6B5C87" />
            <circle cx="48" cy="30" r="4" fill="#8B5CF6" />
            <circle cx="62" cy="30" r="4" fill="#5EEAD4" />

            {/* File Tab */}
            <rect x="84" y="21" width="112" height="18" rx="4" fill="#241E34" />
            <rect x="94" y="27" width="56" height="6" rx="3" fill="#A78BFA" fillOpacity="0.85" />
            <circle cx="186" cy="30" r="2.5" fill="#858195" />

            {/* Header Right Status Chip */}
            <rect x="350" y="23" width="96" height="15" rx="7.5" fill="#7C3AED" fillOpacity="0.3" />
            <rect x="362" y="27" width="72" height="7" rx="3.5" fill="#DDD6FE" fillOpacity="0.85" />

            {/* Hero Mockup in Browser */}
            {/* Avatar / Monogram Circle */}
            <circle cx="64" cy="94" r="22" fill="#241E34" stroke="#7C3AED" strokeWidth="1.5" />
            <text x="64" y="99" fill="#DDD6FE" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">AI</text>

            {/* Greeting / Headings */}
            <rect x="100" y="80" width="140" height="11" rx="4" fill="#EDE9FE" fillOpacity="0.95" />
            <rect x="100" y="98" width="180" height="8" rx="4" fill="#A78BFA" fillOpacity="0.8" />
            <rect x="100" y="112" width="220" height="6" rx="3" fill="#A6A3B5" fillOpacity="0.5" />

            {/* Code / Architecture Window Area */}
            <rect x="32" y="136" width="416" height="106" rx="8" fill="#13101E" stroke="#2A243B" strokeWidth="1" />

            {/* Syntax lines preview */}
            <rect x="48" y="152" width="60" height="7" rx="3" fill="#5EEAD4" fillOpacity="0.9" />
            <rect x="114" y="152" width="90" height="7" rx="3" fill="#EDE9FE" fillOpacity="0.75" />
            <rect x="210" y="152" width="40" height="7" rx="3" fill="#8B5CF6" fillOpacity="0.8" />

            <rect x="64" y="167" width="120" height="6" rx="3" fill="#A6A3B5" fillOpacity="0.55" />
            <rect x="190" y="167" width="80" height="6" rx="3" fill="#5EEAD4" fillOpacity="0.7" />

            <rect x="64" y="181" width="140" height="6" rx="3" fill="#DDD6FE" fillOpacity="0.75" />
            <rect x="210" y="181" width="60" height="6" rx="3" fill="#A78BFA" fillOpacity="0.6" />

            {/* Tech badges strip preview inside mockup */}
            <rect x="48" y="204" width="52" height="18" rx="4" fill="#1F1A2E" stroke="#3D3554" strokeWidth="1" />
            <rect x="56" y="210" width="36" height="6" rx="3" fill="#5EEAD4" fillOpacity="0.85" />

            <rect x="106" y="204" width="68" height="18" rx="4" fill="#1F1A2E" stroke="#3D3554" strokeWidth="1" />
            <rect x="114" y="210" width="52" height="6" rx="3" fill="#A78BFA" fillOpacity="0.85" />

            <rect x="180" y="204" width="44" height="18" rx="4" fill="#1F1A2E" stroke="#3D3554" strokeWidth="1" />
            <rect x="188" y="210" width="28" height="6" rx="3" fill="#DDD6FE" fillOpacity="0.85" />

            <rect x="230" y="204" width="40" height="18" rx="4" fill="#1F1A2E" stroke="#3D3554" strokeWidth="1" />
            <rect x="238" y="210" width="24" height="6" rx="3" fill="#8AA5A1" fillOpacity="0.8" />
          </svg>
        ) : (
          <svg
            className={styles.previewSvg}
            viewBox="0 0 480 270"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            {/* Background & Window Frame */}
            <rect width="480" height="270" fill="#0E1719" />
            <rect x="18" y="14" width="444" height="242" rx="10" fill="#122023" stroke="#1D383E" strokeWidth="1.2" />

            {/* Window Header Bar */}
            <line x1="18" y1="46" x2="462" y2="46" stroke="#1D383E" strokeWidth="1.2" />
            <circle cx="34" cy="30" r="4" fill="#285058" />
            <circle cx="48" cy="30" r="4" fill="#2DD4BF" />
            <circle cx="62" cy="30" r="4" fill="#5EEAD4" />

            {/* Tab: Research Model */}
            <rect x="84" y="21" width="130" height="18" rx="4" fill="#182E33" />
            <rect x="94" y="27" width="80" height="6" rx="3" fill="#5EEAD4" fillOpacity="0.85" />
            <circle cx="204" cy="30" r="2.5" fill="#8AA5A1" />

            {/* Header Right Status Chip */}
            <rect x="340" y="23" width="106" height="15" rx="7.5" fill="#14B8A6" fillOpacity="0.3" />
            <rect x="352" y="27" width="82" height="7" rx="3.5" fill="#5EEAD4" fillOpacity="0.85" />

            {/* Neural Network / Research Graph Diagram */}
            {/* Connecting Synaptic Pathways */}
            <g stroke="#2DD4BF" strokeOpacity="0.35" strokeWidth="1.2">
              {/* Input layer to Hidden Layer 1 */}
              <line x1="88" y1="90" x2="190" y2="78" />
              <line x1="88" y1="90" x2="190" y2="128" />
              <line x1="88" y1="90" x2="190" y2="178" />

              <line x1="88" y1="140" x2="190" y2="78" />
              <line x1="88" y1="140" x2="190" y2="128" />
              <line x1="88" y1="140" x2="190" y2="178" />

              <line x1="88" y1="190" x2="190" y2="78" />
              <line x1="88" y1="190" x2="190" y2="128" />
              <line x1="88" y1="190" x2="190" y2="178" />

              {/* Hidden Layer 1 to Hidden Layer 2 */}
              <line x1="190" y1="78" x2="292" y2="100" stroke="#A78BFA" strokeOpacity="0.4" />
              <line x1="190" y1="78" x2="292" y2="156" stroke="#A78BFA" strokeOpacity="0.4" />
              <line x1="190" y1="128" x2="292" y2="100" stroke="#A78BFA" strokeOpacity="0.4" />
              <line x1="190" y1="128" x2="292" y2="156" stroke="#A78BFA" strokeOpacity="0.4" />
              <line x1="190" y1="178" x2="292" y2="100" stroke="#A78BFA" strokeOpacity="0.4" />
              <line x1="190" y1="178" x2="292" y2="156" stroke="#A78BFA" strokeOpacity="0.4" />

              {/* Hidden Layer 2 to Output Node */}
              <line x1="292" y1="100" x2="394" y2="128" stroke="#5EEAD4" strokeOpacity="0.5" strokeWidth="1.6" />
              <line x1="292" y1="156" x2="394" y2="128" stroke="#5EEAD4" strokeOpacity="0.5" strokeWidth="1.6" />
            </g>

            {/* Input Layer Nodes */}
            <circle cx="88" cy="90" r="10" fill="#143236" stroke="#5EEAD4" strokeWidth="1.5" />
            <circle cx="88" cy="90" r="4" fill="#5EEAD4" />
            <circle cx="88" cy="140" r="10" fill="#143236" stroke="#5EEAD4" strokeWidth="1.5" />
            <circle cx="88" cy="140" r="4" fill="#5EEAD4" />
            <circle cx="88" cy="190" r="10" fill="#143236" stroke="#5EEAD4" strokeWidth="1.5" />
            <circle cx="88" cy="190" r="4" fill="#5EEAD4" />

            {/* Hidden Layer 1 Nodes */}
            <circle cx="190" cy="78" r="11" fill="#201C34" stroke="#A78BFA" strokeWidth="1.5" />
            <circle cx="190" cy="78" r="4" fill="#DDD6FE" />
            <circle cx="190" cy="128" r="11" fill="#201C34" stroke="#A78BFA" strokeWidth="1.5" />
            <circle cx="190" cy="128" r="4" fill="#DDD6FE" />
            <circle cx="190" cy="178" r="11" fill="#201C34" stroke="#A78BFA" strokeWidth="1.5" />
            <circle cx="190" cy="178" r="4" fill="#DDD6FE" />

            {/* Hidden Layer 2 Nodes */}
            <circle cx="292" cy="100" r="11" fill="#1C263A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="292" cy="100" r="4" fill="#7DD3FC" />
            <circle cx="292" cy="156" r="11" fill="#1C263A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="292" cy="156" r="4" fill="#7DD3FC" />

            {/* Output Node (Glow) */}
            <circle cx="394" cy="128" r="14" fill="#133838" stroke="#2DD4BF" strokeWidth="2" />
            <circle cx="394" cy="128" r="6" fill="#5EEAD4" />

            {/* Bottom Research Info Panel */}
            <rect x="36" y="222" width="408" height="24" rx="6" fill="#14262A" stroke="#1D3E44" strokeWidth="1" />
            <rect x="48" y="231" width="120" height="6" rx="3" fill="#8AA5A1" fillOpacity="0.85" />
            <rect x="350" y="230" width="80" height="8" rx="4" fill="#14B8A6" fillOpacity="0.5" />
          </svg>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          {activeLink && statusBadgeText && (
            <span className={styles.statusBadge}>{statusBadgeText}</span>
          )}
          {isSample && (
            <span className={styles.sampleBadge}>{sampleBadgeText}</span>
          )}
        </div>

        <h3 id={`project-title-${id}`} className={styles.title}>
          {title}
        </h3>

        <p className={styles.description}>{description}</p>

        <ul className={styles.techList} aria-label={`${title} technologies`}>
          {technologies.map((tech) => (
            <li key={tech} className={styles.techTag}>
              {tech}
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          {activeLink ? (
            <a
              href={activeLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtn}
              aria-label={`${title} - ${viewButtonText}`}
            >
              <span>{viewButtonText}</span>
              <span className={styles.actionArrow} aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className={styles.statusNotice} role="status">
              <span className={styles.statusDot} aria-hidden="true" />
              <span className={styles.statusNoticeText}>{statusBadgeText}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
