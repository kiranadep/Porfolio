import React, { useEffect, useState } from 'react';
import { SITE_META } from '../data/content';

function formatLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: SITE_META.timezone,
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export default function FooterSection() {
  const [time, setTime] = useState(formatLocalTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(formatLocalTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__wordmark">
          Let&apos;s <span className="text-gradient">build</span> it.
        </div>

        <div className="site-footer__bar">
          <span>
            © {new Date().getFullYear()} {SITE_META.brand}
          </span>
          <span className="mono-label">Local time · {time} IST</span>
          <div className="site-footer__links">
            <a href={SITE_META.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={`mailto:${SITE_META.email}`}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
