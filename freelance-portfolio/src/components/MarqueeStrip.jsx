import React from 'react';
import { MARQUEE_ITEMS } from '../data/content';

export default function MarqueeStrip() {
  return (
    <section className="marquee-band" aria-label="Technologies and services">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
