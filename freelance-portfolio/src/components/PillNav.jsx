import React, { useState } from 'react';
import { SITE_META } from '../data/content';
import kiranPhoto from '../assets/kiran.jpg';

export default function PillNav() {
  const [mag, setMag] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    setMag({
      x: (e.clientX - (r.left + r.width / 2)) * 0.22,
      y: (e.clientY - (r.top + r.height / 2)) * 0.26,
    });
  };

  return (
    <header className="pill-nav-wrap">
      <nav className="pill-nav" aria-label="Primary">
        <a href="#top" className="pill-nav__identity">
          <span className="pill-nav__avatar-wrap">
            <img
              src={kiranPhoto}
              alt=""
              width={32}
              height={32}
              decoding="async"
              className="pill-nav__avatar"
            />
          </span>
          <span className="pill-nav__brand">{SITE_META.brand}</span>
        </a>

        <span className="pill-nav__status">
          <span className="status-dot" aria-hidden="true" />
          <span className="pill-nav__status-text">{SITE_META.status}</span>
        </span>

        <div className="pill-nav__links">
          <a href="#capabilities" className="pill-nav__link">
            Capabilities
          </a>
          <a href="#work" className="pill-nav__link">
            Work
          </a>
          <a href="#process" className="pill-nav__link">
            Process
          </a>
        </div>

        <a
          href="#enquire"
          className="btn btn--primary btn--magnetic pill-nav__cta"
          onPointerMove={onMove}
          onPointerLeave={() => setMag({ x: 0, y: 0 })}
          style={{ transform: `translate3d(${mag.x}px, ${mag.y}px, 0)` }}
        >
          Start a project
        </a>
      </nav>
    </header>
  );
}
