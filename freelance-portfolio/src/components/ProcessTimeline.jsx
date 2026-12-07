import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/content';

export default function ProcessTimeline() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return undefined;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.72 - rect.top) / Math.max(rect.height * 0.78, 1);
      setProgress(Math.max(0.08, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-head" data-reveal="">
          <span className="mono-label">03 · Process</span>
          <h2 className="section-head__title">
            From brief to <span className="text-gradient">production</span>
          </h2>
        </div>

        <div className="timeline">
          <div className="timeline__rail" aria-hidden="true">
            <div
              className="timeline__progress"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>

          <ol className="timeline__list">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num} className="glass-card timeline__item" data-reveal="">
                <div className="timeline__meta">
                  <span className="mono-label timeline__num">{step.num}</span>
                  <span className="trust-chip">{step.duration}</span>
                </div>
                <h3>{step.title}</h3>
                <p className="bento-card__copy">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
