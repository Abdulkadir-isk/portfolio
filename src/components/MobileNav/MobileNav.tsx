import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './MobileNav.module.css';

export type NavSectionId = 'home' | 'intro' | 'projects' | 'skills' | 'credentials' | 'contact';

interface MobileNavProps {
  activeSection?: NavSectionId;
  onSelectSection?: (sectionId: NavSectionId) => void;
  onNavigate?: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeSection = 'home',
  onSelectSection,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({});
  const [pillStyle, setPillStyle] = useState<{ top: number; height: number; ready: boolean }>({
    top: 0,
    height: 44,
    ready: false,
  });
  const { t, locale } = useLanguage();

  const navItems: Array<{ id: NavSectionId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'intro', label: t.nav.intro },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'credentials', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleLinkClick = (sectionId: NavSectionId) => {
    onSelectSection?.(sectionId);
    handleClose();
    onNavigate?.();
  };

  const updateMobilePill = useCallback(() => {
    if (!isOpen) return;
    const listEl = navListRef.current;
    const activeEl = itemRefs.current[activeSection];
    if (!listEl || !activeEl) return;

    const listRect = listEl.getBoundingClientRect();
    const targetRect = activeEl.getBoundingClientRect();
    if (listRect.height === 0 || targetRect.height === 0) return;

    const top = targetRect.top - listRect.top - listEl.clientTop;
    const height = targetRect.height;

    setPillStyle((prev) => {
      if (
        prev.ready &&
        Math.abs(prev.top - top) < 0.5 &&
        Math.abs(prev.height - height) < 0.5
      ) {
        return prev;
      }
      return { top, height, ready: true };
    });
  }, [isOpen, activeSection]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    updateMobilePill();
    const rafId = window.requestAnimationFrame(updateMobilePill);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, updateMobilePill, locale]);

  useEffect(() => {
    if (!isOpen) return;

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && navListRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateMobilePill();
      });
      resizeObserver.observe(navListRef.current);
    }

    window.addEventListener('resize', updateMobilePill);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateMobilePill);
    };
  }, [isOpen, updateMobilePill]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isOpen && event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 860px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        handleClose();
      }
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [handleClose]);

  return (
    <div className={styles.mobileNavWrapper}>
      <button
        ref={toggleButtonRef}
        type="button"
        className={`${styles.toggleButton} ${isOpen ? styles.isOpen : ''}`}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        aria-label={isOpen ? t.nav.menuToggleCloseAria : t.nav.menuToggleOpenAria}
        onClick={handleToggle}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      <div
        id="mobile-nav-panel"
        className={styles.panel}
        hidden={!isOpen}
      >
        <nav aria-label="Mobile Navigation">
          <ul ref={navListRef} className={styles.navList}>
            <li
              className={styles.switchPill}
              aria-hidden="true"
              style={{
                transform: `translate3d(0, ${pillStyle.top}px, 0)`,
                height: `${pillStyle.height}px`,
                opacity: pillStyle.ready ? 1 : 0,
              }}
            />
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className={styles.navItem}>
                  <a
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className={styles.activeDot} aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
};
