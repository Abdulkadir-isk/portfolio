import React from 'react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  sampleBadgeText: string;
  viewButtonText: string;
  disabledTooltipText: string;
  demoUrl?: string;
  repoUrl?: string;
  isSample: boolean;
  previewType: 'analytics' | 'tasks';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  description,
  technologies,
  sampleBadgeText,
  viewButtonText,
  disabledTooltipText,
  demoUrl,
  repoUrl,
  isSample,
  previewType,
}) => {
  const activeLink = demoUrl || repoUrl;

  return (
    <article className={styles.card} aria-labelledby={`project-title-${id}`}>
      <div className={styles.previewContainer}>
        {previewType === 'analytics' ? (
          <svg
            className={styles.previewSvg}
            viewBox="0 0 480 270"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            {/* Background & Window Frame */}
            <rect width="480" height="270" fill="#151320" />
            <rect x="18" y="14" width="444" height="242" rx="10" fill="#1A1727" stroke="#2B263F" strokeWidth="1.2" />

            {/* Window Header Bar */}
            <line x1="18" y1="46" x2="462" y2="46" stroke="#2B263F" strokeWidth="1.2" />
            <circle cx="34" cy="30" r="4" fill="#6B5C87" />
            <circle cx="48" cy="30" r="4" fill="#8B5CF6" />
            <circle cx="62" cy="30" r="4" fill="#5EEAD4" />
            <rect x="84" y="24" width="80" height="12" rx="4" fill="#252136" />
            <rect x="360" y="23" width="86" height="15" rx="7.5" fill="#7C3AED" fillOpacity="0.4" />
            <rect x="372" y="27" width="62" height="7" rx="3.5" fill="#DDD6FE" fillOpacity="0.8" />

            {/* Stat Cards */}
            <rect x="32" y="58" width="126" height="42" rx="6" fill="#211C32" stroke="#332B46" strokeWidth="1" />
            <rect x="42" y="67" width="50" height="6" rx="3" fill="#A6A3B5" fillOpacity="0.5" />
            <rect x="42" y="79" width="70" height="12" rx="4" fill="#EDE9FE" fillOpacity="0.9" />

            <rect x="168" y="58" width="126" height="42" rx="6" fill="#211C32" stroke="#332B46" strokeWidth="1" />
            <rect x="178" y="67" width="55" height="6" rx="3" fill="#A6A3B5" fillOpacity="0.5" />
            <rect x="178" y="79" width="65" height="12" rx="4" fill="#5EEAD4" fillOpacity="0.9" />

            <rect x="304" y="58" width="144" height="42" rx="6" fill="#211C32" stroke="#332B46" strokeWidth="1" />
            <rect x="314" y="67" width="60" height="6" rx="3" fill="#A6A3B5" fillOpacity="0.5" />
            <rect x="314" y="79" width="75" height="12" rx="4" fill="#A78BFA" fillOpacity="0.9" />

            {/* Chart Area */}
            <rect x="32" y="112" width="416" height="130" rx="8" fill="#1C182B" stroke="#2B263F" strokeWidth="1" />

            {/* Chart Grid Lines */}
            <line x1="48" y1="140" x2="432" y2="140" stroke="#2B263F" strokeDasharray="3 3" />
            <line x1="48" y1="175" x2="432" y2="175" stroke="#2B263F" strokeDasharray="3 3" />
            <line x1="48" y1="210" x2="432" y2="210" stroke="#2B263F" strokeDasharray="3 3" />

            {/* Gradient definition for chart fill */}
            <defs>
              <linearGradient id="chartAreaGrad" x1="0" y1="130" x2="0" y2="225" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Chart Wave Area Fill */}
            <path
              d="M48 215 C90 190, 130 220, 175 165 C220 110, 260 185, 305 150 C350 115, 390 160, 432 135 L432 225 L48 225 Z"
              fill="url(#chartAreaGrad)"
            />

            {/* Primary Chart Line */}
            <path
              d="M48 215 C90 190, 130 220, 175 165 C220 110, 260 185, 305 150 C350 115, 390 160, 432 135"
              stroke="#A78BFA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Secondary Comparison Line */}
            <path
              d="M48 190 C95 210, 140 180, 185 200 C230 220, 275 170, 320 190 C365 210, 400 170, 432 175"
              stroke="#5EEAD4"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />

            {/* Data Point Glow Dots */}
            <circle cx="175" cy="165" r="4" fill="#A78BFA" />
            <circle cx="175" cy="165" r="7" stroke="#A78BFA" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="305" cy="150" r="4" fill="#A78BFA" />
            <circle cx="305" cy="150" r="7" stroke="#A78BFA" strokeWidth="1" strokeOpacity="0.5" />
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
            <rect width="480" height="270" fill="#111C20" />
            <rect x="18" y="14" width="444" height="242" rx="10" fill="#142327" stroke="#1D363C" strokeWidth="1.2" />

            {/* Window Header Bar */}
            <line x1="18" y1="46" x2="462" y2="46" stroke="#1D363C" strokeWidth="1.2" />
            <circle cx="34" cy="30" r="4" fill="#285058" />
            <circle cx="48" cy="30" r="4" fill="#2DD4BF" />
            <circle cx="62" cy="30" r="4" fill="#5EEAD4" />
            <rect x="84" y="24" width="90" height="12" rx="4" fill="#1B3137" />
            <rect x="360" y="23" width="86" height="15" rx="7.5" fill="#14B8A6" fillOpacity="0.35" />
            <rect x="372" y="27" width="62" height="7" rx="3.5" fill="#5EEAD4" fillOpacity="0.9" />

            {/* Kanban Columns */}
            {/* Column 1: Todo */}
            <rect x="32" y="58" width="128" height="184" rx="8" fill="#182A2F" stroke="#1F3A41" strokeWidth="1" />
            <rect x="42" y="68" width="46" height="10" rx="3" fill="#8AA5A1" fillOpacity="0.8" />
            <circle cx="146" cy="73" r="7" fill="#1F3A41" />

            {/* Cards in Column 1 */}
            <rect x="40" y="88" width="112" height="42" rx="6" fill="#1E353C" stroke="#25434C" strokeWidth="1" />
            <rect x="48" y="96" width="70" height="6" rx="3" fill="#E8F3F1" fillOpacity="0.9" />
            <rect x="48" y="106" width="92" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.6" />
            <rect x="48" y="117" width="32" height="6" rx="3" fill="#134E4A" />

            <rect x="40" y="136" width="112" height="42" rx="6" fill="#1E353C" stroke="#25434C" strokeWidth="1" />
            <rect x="48" y="144" width="60" height="6" rx="3" fill="#E8F3F1" fillOpacity="0.9" />
            <rect x="48" y="154" width="80" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.6" />
            <rect x="48" y="165" width="40" height="6" rx="3" fill="#134E4A" />

            {/* Column 2: In Progress */}
            <rect x="174" y="58" width="128" height="184" rx="8" fill="#182A2F" stroke="#1F3A41" strokeWidth="1" />
            <rect x="184" y="68" width="62" height="10" rx="3" fill="#2DD4BF" fillOpacity="0.9" />
            <circle cx="288" cy="73" r="7" fill="#1F3A41" />

            {/* Active Card in Column 2 */}
            <rect x="182" y="88" width="112" height="54" rx="6" fill="#223C44" stroke="#2DD4BF" strokeWidth="1.2" />
            <rect x="190" y="96" width="80" height="7" rx="3.5" fill="#E8F3F1" />
            <rect x="190" y="108" width="94" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.7" />
            <rect x="190" y="117" width="65" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.7" />
            <rect x="190" y="128" width="45" height="6" rx="3" fill="#14B8A6" fillOpacity="0.6" />

            <rect x="182" y="148" width="112" height="42" rx="6" fill="#1E353C" stroke="#25434C" strokeWidth="1" />
            <rect x="190" y="156" width="55" height="6" rx="3" fill="#E8F3F1" fillOpacity="0.9" />
            <rect x="190" y="166" width="75" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.6" />

            {/* Column 3: Done */}
            <rect x="316" y="58" width="132" height="184" rx="8" fill="#182A2F" stroke="#1F3A41" strokeWidth="1" />
            <rect x="326" y="68" width="40" height="10" rx="3" fill="#5EEAD4" fillOpacity="0.9" />
            <circle cx="434" cy="73" r="7" fill="#1F3A41" />

            {/* Completed Card in Column 3 */}
            <rect x="324" y="88" width="116" height="42" rx="6" fill="#1E353C" stroke="#25434C" strokeWidth="1" />
            <rect x="332" y="96" width="65" height="6" rx="3" fill="#E8F3F1" fillOpacity="0.7" />
            <rect x="332" y="106" width="85" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.5" />
            <rect x="332" y="117" width="38" height="6" rx="3" fill="#5EEAD4" fillOpacity="0.4" />

            <rect x="324" y="136" width="116" height="42" rx="6" fill="#1E353C" stroke="#25434C" strokeWidth="1" />
            <rect x="332" y="144" width="75" height="6" rx="3" fill="#E8F3F1" fillOpacity="0.7" />
            <rect x="332" y="154" width="60" height="5" rx="2.5" fill="#8AA5A1" fillOpacity="0.5" />
          </svg>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          {isSample && (
            <span className={styles.sampleBadge}>{sampleBadgeText}</span>
          )}
        </div>

        <h3 id={`project-title-${id}`} className={styles.title}>
          {title}
        </h3>

        <p className={styles.description}>{description}</p>

        <ul className={styles.techList} aria-label={`${title} ${sampleBadgeText}`}>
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
            >
              <span>{viewButtonText}</span>
              <span className={styles.actionArrow} aria-hidden="true">↗</span>
            </a>
          ) : (
            <span
              className={styles.actionBtnDisabled}
              aria-disabled="true"
              role="button"
              tabIndex={-1}
              title={disabledTooltipText}
            >
              <span>{viewButtonText}</span>
              <span className={styles.actionArrow} aria-hidden="true">↗</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
