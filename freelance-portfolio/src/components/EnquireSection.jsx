import React, { useEffect, useState } from 'react';
import { FillMorph } from 'fillmorph/react';
import { SITE_META } from '../data/content';
import { submitContactWithRetry } from '../services/api';
import { ICON_SEND, ICON_CHECK } from '../icons/morphIcons';

const SPRING_SNAPPY = { stiffness: 260, damping: 24, mass: 1 };

export default function EnquireSection({ prefillText = '' }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', note: '' });

  useEffect(() => {
    if (prefillText) {
      setForm((prev) => ({ ...prev, message: prefillText }));
    }
  }, [prefillText]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus({
        state: 'error',
        note: 'Please fill in your name, email, and project brief.',
      });
      return;
    }

    // Optimistic UI: clear form immediately while submitting with 1 auto-retry
    const snapshot = { ...form };
    setForm({ name: '', email: '', message: '' });
    setStatus({ state: 'sending', note: 'Sending your brief…' });

    try {
      await submitContactWithRetry(trimmed);
      setStatus({
        state: 'sent',
        note: 'Received. Kiran will reply within 24 hours.',
      });
    } catch (err) {
      setForm(snapshot);
      setStatus({
        state: 'error',
        note: `${err.message || 'Could not reach server.'} You can also email ${SITE_META.email}.`,
      });
    }
  };

  return (
    <section id="enquire" className="section">
      <div className="container">
        <div className="enquire-shell glass-card" data-reveal="">
          <div className="enquire-shell__copy">
            <span className="mono-label">04 · Start a project</span>
            <h2>
              Ready to ship something <span className="text-gradient">real</span>?
            </h2>
            <p className="bento-card__copy">
              Tell me what you need built or automated. Your brief goes straight to my Django
              dashboard with instant notification.
            </p>
            <div className="enquire-direct">
              <a href={`mailto:${SITE_META.email}`} className="bento-link">
                {SITE_META.email}
              </a>
              <span className="mono-label">{SITE_META.location}</span>
            </div>
          </div>

          <form className="enquire-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="enq-name">
                Name
              </label>
              <input
                id="enq-name"
                type="text"
                className="field__input"
                placeholder="Rohan Deshmukh"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="enq-email">
                Email
              </label>
              <input
                id="enq-email"
                type="email"
                className="field__input"
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="enq-brief">
                Project brief
              </label>
              <textarea
                id="enq-brief"
                className="field__textarea"
                placeholder="Website, full-stack MVP, or workflow automation — plus your target timeline."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            {status.state === 'sent' && (
              <div className="form-banner form-banner--ok" role="status">
                {status.note}
              </div>
            )}
            {status.state === 'error' && (
              <div className="form-banner form-banner--err" role="alert">
                {status.note}
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary enquire-submit"
              disabled={status.state === 'sending'}
            >
              <FillMorph
                icon={status.state === 'sent' ? ICON_CHECK : ICON_SEND}
                springConfig={SPRING_SNAPPY}
                width={16}
                height={16}
                fill="currentColor"
                aria-hidden="true"
              />
              {status.state === 'sending'
                ? 'Sending…'
                : status.state === 'sent'
                  ? 'Brief sent'
                  : 'Send project brief'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
