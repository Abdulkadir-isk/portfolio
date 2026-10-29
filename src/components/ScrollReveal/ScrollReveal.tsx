import React, { useEffect, useRef, useState } from 'react';
import styles from './ScrollReveal.module.css';

interface ScrollRevealProps {
  children: React.ReactNode;
}

function shouldSkipRevealAnimation(): boolean {
  if (typeof window === 'undefined') return true;
  if (typeof IntersectionObserver === 'undefined') return true;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
  } catch {
    return true;
  }
  return false;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState<boolean>(shouldSkipRevealAnimation);
  const [isDone, setIsDone] = useState<boolean>(shouldSkipRevealAnimation);

  useEffect(() => {
    if (isRevealed) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -8px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isRevealed]);

  useEffect(() => {
    if (!isRevealed || isDone) return;
    const timer = window.setTimeout(() => {
      setIsDone(true);
    }, 740);
    return () => window.clearTimeout(timer);
  }, [isRevealed, isDone]);

  return (
    <div
      ref={containerRef}
      data-reveal-group={isRevealed ? 'true' : 'false'}
      data-reveal-done={isDone ? 'true' : 'false'}
      className={`${styles.revealBlock} ${isRevealed ? styles.revealed : ''}`}
    >
      {children}
    </div>
  );
};
