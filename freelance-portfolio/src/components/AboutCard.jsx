import React from 'react';
import kiranPhoto from '../assets/kiran.jpg';

export default function AboutCard({ BentoCard }) {
  return (
    <BentoCard spanClass="bento-card--1x2 about-card">
      <span className="mono-label">08 · About</span>

      <div className="about-card__media">
        <div className="about-card__backdrop" aria-hidden="true" />
        <img
          src={kiranPhoto}
          alt="Kiran Adep, freelance full-stack developer"
          width={768}
          height={1024}
          loading="lazy"
          decoding="async"
          className="about-card__img"
        />
        <div className="about-card__sky" aria-hidden="true" />
        <div className="about-card__tint" aria-hidden="true" />
        <div className="about-card__fade" aria-hidden="true" />
        <div className="about-card__grain" aria-hidden="true" />
        <div className="about-card__chip">
          <span className="status-dot" aria-hidden="true" />
          <span>Available for work</span>
        </div>
      </div>

      <div className="about-card__body">
        <h3>
          HI, I&apos;M <span className="text-gradient">KIRAN</span>
        </h3>
        <p className="bento-card__copy">
          I build fast React products and automations that cut manual work.
        </p>
      </div>
    </BentoCard>
  );
}
