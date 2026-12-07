import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';

export default function SelectedWork({ projects, onBuildSimilar }) {
  const [activeCase, setActiveCase] = useState(null);

  useEffect(() => {
    if (!activeCase) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCase]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-head" data-reveal="">
          <span className="mono-label">02 · Selected Work</span>
          <h2 className="section-head__title">
            Shipped <span className="text-gradient">client</span> systems
          </h2>
        </div>

        <div className="cases-track">
          {projects.map((item, idx) => (
            <article key={item.id} className="glass-card case-card" data-reveal="">
              <div className="case-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    if (item.localFallback && !e.currentTarget.dataset.triedLocal) {
                      e.currentTarget.dataset.triedLocal = '1';
                      e.currentTarget.src = item.localFallback;
                    } else {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = item.fallbackImage;
                    }
                  }}
                />
                <span className="case-card__index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="case-card__body">
                <div className="case-card__top">
                  <div>
                    <span className="mono-label">{item.client || item.type}</span>
                    <h3>{item.title}</h3>
                  </div>
                  {item.metric && (
                    <div className="case-card__metric">
                      <span className="case-card__metric-val text-gradient">{item.metric}</span>
                      <span className="case-card__metric-lbl">{item.metricLabel}</span>
                    </div>
                  )}
                </div>

                <div className="case-psr">
                  <div>
                    <span className="mono-label">Problem</span>
                    <p>{item.problem || item.description}</p>
                  </div>
                  <div>
                    <span className="mono-label">Solution</span>
                    <p>{item.solution || item.description}</p>
                  </div>
                  <div>
                    <span className="mono-label">Result</span>
                    <p>{item.result || 'Deployed and running in production.'}</p>
                  </div>
                </div>

                <div className="case-card__foot">
                  <div className="stack-chips">
                    {item.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="trust-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="case-card__actions">
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setActiveCase(item)}
                    >
                      Details
                    </button>
                    {item.liveLink && (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        Live <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        activeCase &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeCase.title}
            onClick={() => setActiveCase(null)}
          >
            <div className="glass-card modal-dialog" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                aria-label="Close case study"
                onClick={() => setActiveCase(null)}
              >
                <X size={18} />
              </button>
              <div className="modal-media">
                <img
                  src={activeCase.image}
                  alt={activeCase.title}
                  onError={(e) => {
                    if (activeCase.localFallback && !e.currentTarget.dataset.triedLocal) {
                      e.currentTarget.dataset.triedLocal = '1';
                      e.currentTarget.src = activeCase.localFallback;
                    } else {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = activeCase.fallbackImage;
                    }
                  }}
                />
              </div>
              <div className="modal-body">
                <span className="mono-label">
                  {activeCase.client || activeCase.type} · {activeCase.date}
                </span>
                <h2>{activeCase.title}</h2>
                <p className="bento-card__copy">
                  {activeCase.description || `${activeCase.problem} ${activeCase.solution}`}
                </p>
                <div className="stack-chips">
                  {activeCase.technologies.map((tech) => (
                    <span key={tech} className="trust-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="case-card__actions">
                  {activeCase.liveLink && (
                    <a
                      href={activeCase.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      Visit live site <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href="#enquire"
                    className="btn btn--ghost"
                    onClick={() => {
                      onBuildSimilar(activeCase.title);
                      setActiveCase(null);
                    }}
                  >
                    Build something similar
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
