import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import { MobileNav, type NavSectionId } from '../MobileNav/MobileNav';
import styles from './Header.module.css';

const SECTION_ORDER: NavSectionId[] = [
  'home',
  'intro',
  'projects',
  'skills',
  'credentials',
  'contact',
];

const SCROLL_UNLOCK_KEYS = new Set([
  'ArrowDown',
  'ArrowUp',
  'PageDown',
  'PageUp',
  'Home',
  'End',
  ' ',
]);

export const Header: React.FC = () => {
  const { t, locale } = useLanguage();
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({});
  const activeSectionRef = useRef<NavSectionId>('home');
  const lockedTargetRef = useRef<NavSectionId | null>(null);
  const lockExpiresAtRef = useRef<number>(0);

  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navItems: Array<{ id: NavSectionId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'intro', label: t.nav.intro },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'credentials', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ];

  const commitActiveSection = useCallback((next: NavSectionId) => {
    if (activeSectionRef.current !== next) {
      activeSectionRef.current = next;
      setActiveSection(next);
    }
  }, []);

  const updatePillGeometry = useCallback(() => {
    const listEl = navListRef.current;
    const activeEl = linkRefs.current[activeSection];
    if (!listEl || !activeEl) return;

    const listRect = listEl.getBoundingClientRect();
    const targetRect = activeEl.getBoundingClientRect();
    if (listRect.width === 0 || targetRect.width === 0) return;

    const left = targetRect.left - listRect.left - listEl.clientLeft;
    const width = targetRect.width;

    setPillStyle((prev) => {
      if (
        prev.ready &&
        Math.abs(prev.left - left) < 0.5 &&
        Math.abs(prev.width - width) < 0.5
      ) {
        return prev;
      }
      return { left, width, ready: true };
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    updatePillGeometry();
    const rafId = window.requestAnimationFrame(updatePillGeometry);
    return () => window.cancelAnimationFrame(rafId);
  }, [updatePillGeometry, locale]);

  useEffect(() => {
    const handleResize = () => {
      updatePillGeometry();
    };

    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updatePillGeometry();
      });
      if (navListRef.current) {
        resizeObserver.observe(navListRef.current);
      }
      for (const id of SECTION_ORDER) {
        const linkEl = linkRefs.current[id];
        if (linkEl) {
          resizeObserver.observe(linkEl);
        }
      }
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        updatePillGeometry();
      }).catch(() => {
        // Ignore font promise rejection
      });
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [updatePillGeometry, locale]);

  useEffect(() => {
    let ticking = false;

    const evaluateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      const maxScroll = Math.max(0, docHeight - viewportHeight);
      const remainingScroll = Math.max(0, maxScroll - scrollY);

      setIsScrolled(scrollY > 12);

      // Keep clicked target stable while browser smooth-scrolls to destination
      if (lockedTargetRef.current) {
        if (Date.now() < lockExpiresAtRef.current) {
          const targetId = lockedTargetRef.current;
          let arrived = false;

          if (targetId === 'home' && scrollY <= 20) {
            arrived = true;
          } else if (targetId === 'contact' && remainingScroll <= 20) {
            arrived = true;
          } else {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              const targetTop = targetEl.getBoundingClientRect().top;
              if (targetTop >= headerHeight - 12 && targetTop <= headerHeight + 48) {
                arrived = true;
              }
            }
          }

          if (!arrived) {
            ticking = false;
            return;
          }
          lockedTargetRef.current = null;
          ticking = false;
          return;
        }
        lockedTargetRef.current = null;
      }

      let nextSection: NavSectionId = 'home';

      if (scrollY <= 36) {
        nextSection = 'home';
      } else if (maxScroll > 40 && remainingScroll <= 16) {
        nextSection = 'contact';
      } else {
        const usableHeight = Math.max(1, viewportHeight - headerHeight);
        const bottomWindow = 220;
        const bottomProgress =
          maxScroll > 80 && remainingScroll < bottomWindow
            ? 1 - remainingScroll / bottomWindow
            : 0;
        const focalRatio = 0.35 + bottomProgress * 0.45;
        const focalY = headerHeight + usableHeight * focalRatio;

        let candidate: NavSectionId = 'home';
        for (const id of SECTION_ORDER) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= focalY) {
            candidate = id;
          }
        }

        // Boundary hysteresis prevents micro-flicker when resting near a section edge
        const currentId = activeSectionRef.current;
        if (candidate !== currentId) {
          const currentEl = document.getElementById(currentId);
          if (currentEl) {
            const curRect = currentEl.getBoundingClientRect();
            const hysteresis = 16;
            if (
              focalY >= curRect.top - hysteresis &&
              focalY <= curRect.bottom + hysteresis
            ) {
              candidate = currentId;
            }
          }
        }

        nextSection = candidate;
      }

      commitActiveSection(nextSection);
      ticking = false;
    };

    const scheduleEvaluation = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateActiveSection);
      }
    };

    const clearLockOnManualInput = () => {
      lockedTargetRef.current = null;
      lockExpiresAtRef.current = 0;
    };

    const clearLockOnKeyScroll = (e: KeyboardEvent) => {
      if (SCROLL_UNLOCK_KEYS.has(e.key)) {
        clearLockOnManualInput();
      }
    };

    let sectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      sectionObserver = new IntersectionObserver(
        () => {
          scheduleEvaluation();
        },
        {
          rootMargin: '-10% 0px -15% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
        }
      );

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el) {
          sectionObserver.observe(el);
        }
      }
    }

    evaluateActiveSection();
    window.addEventListener('scroll', scheduleEvaluation, { passive: true });
    window.addEventListener('resize', scheduleEvaluation, { passive: true });
    window.addEventListener('wheel', clearLockOnManualInput, { passive: true });
    window.addEventListener('touchmove', clearLockOnManualInput, { passive: true });
    window.addEventListener('keydown', clearLockOnKeyScroll);

    return () => {
      sectionObserver?.disconnect();
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      window.removeEventListener('wheel', clearLockOnManualInput);
      window.removeEventListener('touchmove', clearLockOnManualInput);
      window.removeEventListener('keydown', clearLockOnKeyScroll);
    };
  }, [commitActiveSection]);

  const handleSelectSection = useCallback(
    (sectionId: NavSectionId) => {
      lockedTargetRef.current = sectionId;
      lockExpiresAtRef.current = Date.now() + 1100;
      commitActiveSection(sectionId);
    },
    [commitActiveSection]
  );

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}
    >
      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          aria-label={portfolioData.name}
          onClick={() => handleSelectSection('home')}
        >
          <span>{portfolioData.initials}</span>
          <span className={styles.brandDot} aria-hidden="true">.</span>
        </a>

        <div className={styles.desktopNav}>
          <nav aria-label="Main Navigation">
            <ul ref={navListRef} className={styles.navList}>
              <li
                className={styles.switchPill}
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.ready ? 1 : 0,
                }}
              />
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className={styles.navItem}>
                    <a
                      ref={(el) => {
                        linkRefs.current[item.id] = el;
                      }}
                      href={`#${item.id}`}
                      className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => handleSelectSection(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <MobileNav
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
          />
        </div>
      </div>
    </header>
  );
};
