import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FillMorph } from 'fillmorph/react';
import { HERO_CONTENT, SITE_META } from '../data/content';
import kiranPhoto from '../assets/kiran.jpg';
import {
  ICON_WEBSITE,
  ICON_FULLSTACK,
  ICON_AUTOMATION,
  ICON_SELECTED,
  ICON_RING,
  ICON_CHECK,
  ICON_SEND,
} from '../icons/morphIcons';

const SYSTEM_NODES = [
  { id: 'lead', label: 'Lead', detail: 'QR / Web intake', idleIcon: ICON_RING, activeIcon: ICON_WEBSITE },
  { id: 'crm', label: 'CRM', detail: 'Digital records', idleIcon: ICON_WEBSITE, activeIcon: ICON_FULLSTACK },
  { id: 'invoice', label: 'Plan', detail: '1-Tap renewal', idleIcon: ICON_SELECTED, activeIcon: ICON_CHECK },
  { id: 'notify', label: 'Notify', detail: 'Telegram & WA', idleIcon: ICON_SEND, activeIcon: ICON_AUTOMATION },
];

const SPRING_CONFIG = { stiffness: 170, damping: 20, mass: 1 };

export default function HeroSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(true);
  const [tilt, setTilt] = useState({ rx: -6, ry: -8 });
  const visualRef = useRef(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView) return undefined;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SYSTEM_NODES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [inView]);

  const handle3DMove = (e) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 22,
    });
  };

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__availability">
            <span className="hero__avatar-ring">
              <img
                src={kiranPhoto}
                alt=""
                width={40}
                height={40}
                decoding="async"
                className="hero__avatar"
              />
            </span>
            <span className="hero__avail-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{SITE_META.status}</span>
            </span>
          </div>

          <span className="mono-label">{HERO_CONTENT.eyebrow}</span>

          <h1 className="hero__title" data-reveal="">
            <span className="line-mask">
              <span className="line-mask__inner" style={{ '--line-i': 0 }}>
                {HERO_CONTENT.headlineBefore}{' '}
                <span className="text-gradient">{HERO_CONTENT.headlineHighlight}</span>
              </span>
            </span>
            <span className="line-mask">
              <span className="line-mask__inner" style={{ '--line-i': 1 }}>
                {HERO_CONTENT.headlineAfter}
              </span>
            </span>
          </h1>

          <p className="hero__subhead">{HERO_CONTENT.subhead}</p>

          <div className="hero__actions">
            <a href="#enquire" className="btn btn--primary">
              {HERO_CONTENT.primaryCta}
              <ArrowUpRight size={17} />
            </a>
            <a href="#work" className="btn btn--ghost">
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>

          <div className="hero__chips" aria-label="Performance highlights">
            {HERO_CONTENT.trustChips.map((chip) => (
              <span key={chip} className="trust-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={visualRef}
          className={`hero__3d-stage ${inView ? '' : 'is-paused'}`}
          onPointerMove={handle3DMove}
          onPointerLeave={() => setTilt({ rx: -6, ry: -8 })}
          aria-label="Interactive 3D paper-to-digital system showcase"
        >
          <div
            className="hero__3d-stack"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Back 3D layer: Paper Register */}
            <div className="stack-layer stack-layer--paper" aria-hidden="true">
              <span className="mono-label">Before · Paper Register</span>
              <div className="paper-lines">
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* Middle 3D layer: Digital Sync */}
            <div className="stack-layer stack-layer--sync" aria-hidden="true">
              <span className="mono-label">Engine · Automated Sync</span>
            </div>

            {/* Front 3D layer: Live System Panel */}
            <div className="hero__system glass-card stack-layer--front">
              <div className="hero__system-head">
                <span className="mono-label">System · Paperless Flow</span>
                <span className="mono-label hero__system-state">
                  {SYSTEM_NODES[activeStep].label} active
                </span>
              </div>

              <svg
                className="hero__system-svg"
                viewBox="0 0 460 110"
                role="img"
                aria-label="Animated data flow from Lead to CRM to Plan to Notify"
              >
                {[0, 1, 2].map((idx) => {
                  const x1 = 44 + idx * 124 + 28;
                  const x2 = 44 + (idx + 1) * 124 - 28;
                  return (
                    <g key={idx}>
                      <line x1={x1} y1={55} x2={x2} y2={55} className="sys-line" />
                      <line
                        x1={x1}
                        y1={55}
                        x2={x2}
                        y2={55}
                        className={`sys-pulse ${activeStep === idx ? 'is-hot' : ''}`}
                        style={{ '--pulse-delay': `${idx * 260}ms` }}
                      />
                    </g>
                  );
                })}
                {SYSTEM_NODES.map((node, idx) => {
                  const cx = 44 + idx * 124;
                  const isActive = idx === activeStep;
                  return (
                    <g key={node.id}>
                      <circle
                        cx={cx}
                        cy={55}
                        r={24}
                        className={`sys-node-ring ${isActive ? 'is-active' : ''}`}
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="hero__nodes">
                {SYSTEM_NODES.map((node, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`sys-node-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                    >
                      <span className="sys-node-card__icon" aria-hidden="true">
                        <FillMorph
                          icon={isActive ? node.activeIcon : node.idleIcon}
                          springConfig={SPRING_CONFIG}
                          width={20}
                          height={20}
                          fill="currentColor"
                        />
                      </span>
                      <span className="sys-node-card__label">{node.label}</span>
                      <span className="sys-node-card__detail">{node.detail}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
