import React from 'react';

export type TechKey = 'python' | 'java' | 'kotlin' | 'react' | 'sql';

interface TechIconProps {
  tech: TechKey;
  uid: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ tech, uid, size }) => {
  switch (tech) {
    case 'python': {
      const s = size ?? 30;
      return (
        <svg
          width={s}
          height={s}
          viewBox="12 1.8 104 104.2"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id={`pyBlue-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5A9FD4" />
              <stop offset="100%" stopColor="#306998" />
            </linearGradient>
            <linearGradient id={`pyYellow-${uid}`} x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FFD43B" />
              <stop offset="100%" stopColor="#FFE873" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#pyBlue-${uid})`}
            d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"
          />
          <path
            fill={`url(#pyYellow-${uid})`}
            d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"
          />
        </svg>
      );
    }

    case 'java': {
      const s = size ?? 30;
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 128 128"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#5382A1"
            d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zM44.629 84.455s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336zM102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zM90.509 93.031c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.001.359-.327.468-.617zM52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"
          />
          <path
            fill="#E76F00"
            d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187zM76.491 1.587s12.968 12.976-12.288 32.923c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"
          />
        </svg>
      );
    }

    case 'kotlin': {
      const s = size ?? 26;
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id={`kotlinOfficial-${uid}`}
              x1="24"
              y1="0"
              x2="0"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.003" stopColor="#E44857" />
              <stop offset="0.469" stopColor="#C711E1" />
              <stop offset="1" stopColor="#7F52FF" />
            </linearGradient>
          </defs>
          <polygon points="24,24 0,24 0,0 24,0 12,12" fill={`url(#kotlinOfficial-${uid})`} />
        </svg>
      );
    }

    case 'react': {
      const s = size ?? 30;
      return (
        <svg
          width={s}
          height={s}
          viewBox="-11.5 -10.23174 23 20.46348"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    }

    case 'sql': {
      // SQL is an ISO/IEC query language standard without an official brand logo;
      // rendered as a clean, unbranded neutral database placeholder symbol.
      const s = size ?? 28;
      return (
        <svg
          width={s}
          height={s}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" stroke="#B8BDD0" strokeWidth="1.6" />
          <path
            d="M4.5 5.5V12C4.5 13.52 7.86 14.75 12 14.75C16.14 14.75 19.5 13.52 19.5 12V5.5"
            stroke="#B8BDD0"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 12V18.5C4.5 20.02 7.86 21.25 12 21.25C16.14 21.25 19.5 20.02 19.5 18.5V12"
            stroke="#B8BDD0"
            strokeWidth="1.6"
          />
        </svg>
      );
    }
  }
};
