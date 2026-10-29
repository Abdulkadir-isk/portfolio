import React, { useEffect, useState, useCallback } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './IntroSplash.module.css';

interface IntroSplashProps {
  onComplete?: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    // If user already saw it in this session, don't show
    if (typeof window !== 'undefined') {
      try {
        const seen = window.sessionStorage.getItem('portfolio_intro_seen');
        if (seen) return false;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return false;
        }
      } catch {
        // Fallback gracefully
      }
    }
    return true;
  });

  const [isFading, setIsFading] = useState<boolean>(false);

  const dismiss = useCallback(() => {
    setIsFading(true);
    try {
      window.sessionStorage.setItem('portfolio_intro_seen', '1');
    } catch {
      // ignore
    }
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 350);
    return () => clearTimeout(timer);
  }, [onComplete]);

  useEffect(() => {
    if (!isVisible) return;

    // Auto-advance after 1.35 seconds
    const autoTimer = setTimeout(() => {
      dismiss();
    }, 1350);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(autoTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, dismiss]);

  if (!isVisible) return null;

  return (
    <aside
      className={`${styles.splashOverlay} ${isFading ? styles.hidden : ''}`}
      aria-label={t.introSplash?.monogramLabel || 'Giriş animasyonu'}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className={styles.skipBtn}
        onClick={dismiss}
        aria-label={t.introSplash?.skipText || 'Atla (ESC)'}
      >
        {t.introSplash?.skipText || 'Atla (ESC)'}
      </button>

      <div className={styles.monogramContainer}>
        <div className={styles.monogramBadge}>
          <span className={styles.monogramText}>
            AI<span className={styles.monogramAccentDot}>.</span>
          </span>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} />
        </div>

        <div className={styles.dotsRow} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      </div>
    </aside>
  );
};
