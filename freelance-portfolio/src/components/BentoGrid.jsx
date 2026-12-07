import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IMPACT_METRICS } from '../data/content';
import AboutCard from './AboutCard';

const TYPING_LINES = [
  'Book a gym trial -> Branch 1',
  'Request MVP quote -> Scope locked',
  'Sync payment -> WhatsApp alert sent',
];

function useInViewOnce(ref) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);

  return visible;
}

function BentoCard({ spanClass = '', children }) {
  const cardRef = useRef(null);

  const onPointerMove = (e) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 6; // max ~3deg tilt (< 4deg)
    const ry = (px - 0.5) * 6;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
  };

  const onPointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article
      ref={cardRef}
      className={`glass-card bento-card ${spanClass}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </article>
  );
}

export default function BentoGrid({ featuredProject }) {
  const gridRef = useRef(null);
  const visible = useInViewOnce(gridRef);

  const [typedText, setTypedText] = useState(TYPING_LINES[0]);
  const [score, setScore] = useState(96);
  const [manualSaved, setManualSaved] = useState(70);

  // Typing micro-demo on scroll into view
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!visible || reduced) return undefined;

    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const timer = setInterval(() => {
      const target = TYPING_LINES[lineIdx];
      if (!deleting) {
        charIdx += 1;
        setTypedText(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          deleting = true;
        }
      } else {
        charIdx -= 2;
        if (charIdx <= 0) {
          charIdx = 0;
          deleting = false;
          lineIdx = (lineIdx + 1) % TYPING_LINES.length;
        }
        setTypedText(target.slice(0, Math.max(0, charIdx)));
      }
    }, 65);

    return () => clearInterval(timer);
  }, [visible]);

  // Counting micro-demo on scroll into view
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!visible || reduced) return undefined;

    let frame = 0;
    const totalFrames = 24;
    const timer = setInterval(() => {
      frame += 1;
      const p = Math.min(1, frame / totalFrames);
      setScore(Math.round(72 + 24 * p));
      setManualSaved(Math.round(25 + 45 * p));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);

    return () => clearInterval(timer);
  }, [visible]);

  return (
    <section id="capabilities" className="section">
      <div className="container">
        <div className="section-head" data-reveal="">
          <span className="mono-label">01 · Capabilities</span>
          <h2 className="section-head__title">
            Built for <span className="text-gradient">speed</span> and real ops
          </h2>
        </div>

        <div ref={gridRef} className={`bento-grid ${visible ? 'is-active' : ''}`}>
          {/* 08. 1x2 About Card (anchored col 1, rows 1-2) */}
          <AboutCard BentoCard={BentoCard} />

          {/* 1. 2x1 Conversion Websites */}
          <BentoCard spanClass="bento-card--2x1">
            <span className="mono-label">01 · Conversion Websites</span>
            <h3>Pages engineered to convert</h3>
            <p className="bento-card__copy">
              Fast React and Next.js storefronts with responsive polish, clear hierarchy, and
              frictionless enquiry capture.
            </p>
            <div className="micro-terminal" aria-label="Live form preview">
              <span className="micro-terminal__prompt">&gt;</span>
              <span className="micro-terminal__text">{typedText}</span>
              <span className="micro-terminal__caret" aria-hidden="true" />
            </div>
          </BentoCard>

          {/* 2. 1x2 Digital Automation */}
          <BentoCard spanClass="bento-card--1x2">
            <span className="mono-label">02 · Digital Automation</span>
            <h3>Paperwork to digital ops</h3>
            <p className="bento-card__copy">
              Replace manual registers with Telegram approval bots, live synced records, and 1-tap
              WhatsApp renewal reminders.
            </p>
            <div className="micro-pipeline">
              <div className="micro-pipe-row">
                <span className="micro-pipe-dot" />
                <span>QR Intake</span>
                <span className="micro-pipe-tag">200 OK</span>
              </div>
              <div className="micro-pipe-line" />
              <div className="micro-pipe-row">
                <span className="micro-pipe-dot" />
                <span>Telegram Bot</span>
                <span className="micro-pipe-tag">1-Tap</span>
              </div>
              <div className="micro-pipe-line" />
              <div className="micro-pipe-row">
                <span className="micro-pipe-dot" />
                <span>CRM &amp; WhatsApp</span>
                <span className="micro-pipe-tag">Synced</span>
              </div>
            </div>
          </BentoCard>

          {/* 3. 1x1 Full-Stack MVPs */}
          <BentoCard>
            <span className="mono-label">03 · Full-Stack MVPs</span>
            <h3>APIs &amp; Admin Portals</h3>
            <p className="bento-card__copy">
              Role-based dashboards backed by Django, Spring Boot, or ASP.NET Core and PostgreSQL.
            </p>
            <div className="micro-status">
              <span className="status-dot" aria-hidden="true" />
              <span>REST · JWT · Postgres</span>
            </div>
          </BentoCard>

          {/* 4. 1x1 Performance Gauge */}
          <BentoCard>
            <span className="mono-label">04 · Performance</span>
            <div className="gauge-wrap">
              <svg viewBox="0 0 100 100" className="gauge-svg" aria-hidden="true">
                <circle cx="50" cy="50" r="40" className="gauge-track" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className="gauge-fill"
                  style={{ '--gauge-offset': `${251.2 * (1 - score / 100)}` }}
                />
              </svg>
              <div className="gauge-value">{score}</div>
            </div>
            <p className="bento-card__copy">Lighthouse performance target across mobile &amp; desktop.</p>
          </BentoCard>

          {/* 5. 2x1 Recent Build */}
          <BentoCard spanClass="bento-card--2x1 bento-card--media">
            <div className="bento-recent">
              <div className="bento-recent__info">
                <span className="mono-label">05 · Recent Build</span>
                <h3>{featuredProject?.title || 'The GoodLife Fitness Club & Gym'}</h3>
                <p className="bento-card__copy">
                  {featuredProject?.result ||
                    'Two-branch gym website + automated Telegram & digital member management.'}
                </p>
                <a href="#work" className="bento-link">
                  Inspect case study <ArrowUpRight size={15} />
                </a>
              </div>
              {featuredProject?.image && (
                <div className="bento-recent__thumb">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    loading="lazy"
                    onError={(e) => {
                      if (featuredProject.localFallback && !e.currentTarget.dataset.triedLocal) {
                        e.currentTarget.dataset.triedLocal = '1';
                        e.currentTarget.src = featuredProject.localFallback;
                      } else {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = featuredProject.fallbackImage;
                      }
                    }}
                  />
                </div>
              )}
            </div>
          </BentoCard>

          {/* 6. 1x1 Stats Card */}
          <BentoCard>
            <span className="mono-label">06 · Impact</span>
            <div className="stat-big text-gradient">{manualSaved}%</div>
            <p className="bento-card__copy">Less manual data entry with automated sheet &amp; bot flows.</p>
            <div className="mini-metrics">
              {IMPACT_METRICS.slice(0, 2).map((m) => (
                <span key={m.label} className="trust-chip">
                  {m.value} {m.label}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* 7. 1x1 Core Stack */}
          <BentoCard>
            <span className="mono-label">07 · Stack</span>
            <h3>Production tools</h3>
            <div className="stack-chips">
              {['React', 'Next.js', 'Django', 'PostgreSQL', 'Apps Script', 'Vercel'].map((t) => (
                <span key={t} className="trust-chip">
                  {t}
                </span>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
