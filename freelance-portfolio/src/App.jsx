import React, { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import AuroraBackground from './components/AuroraBackground';
import PillNav from './components/PillNav';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import BentoGrid from './components/BentoGrid';
import SelectedWork from './components/SelectedWork';
import ProcessTimeline from './components/ProcessTimeline';
import EnquireSection from './components/EnquireSection';
import FooterSection from './components/FooterSection';
import CustomCursor from './components/CustomCursor';
import { CASE_STUDIES } from './data/content';
import {
  generateProjectPlate,
  getPortfolioData,
  pingHealth,
  resolveMediaUrl,
} from './services/api';

function mergeCases(liveProjects) {
  return CASE_STUDIES.map((c) => {
    const fallback = generateProjectPlate(c.title, c.client);
    const liveMatch = liveProjects.find(
      (p) => p.title?.toLowerCase().includes(c.title.toLowerCase().slice(0, 10))
    );
    const backendImg = liveMatch?.image || liveMatch?.image_url;
    const isBackendDefault = backendImg && backendImg.includes('Shopease.png');
    const chosenImg = !isBackendDefault && backendImg ? backendImg : c.imageUrl;

    return {
      ...c,
      liveLink: c.liveLink || liveMatch?.live_link || '',
      image: resolveMediaUrl(chosenImg) || fallback,
      localFallback: c.imageUrl || fallback,
      fallbackImage: fallback,
    };
  });
}

export default function App() {
  const [liveProjects, setLiveProjects] = useState([]);
  const [briefPrefill, setBriefPrefill] = useState('');

  // Wake Render & Neon immediately without blocking render, and load live projects
  useEffect(() => {
    pingHealth();
    let active = true;
    getPortfolioData().then((res) => {
      if (active && res.projects.length > 0) {
        setLiveProjects(res.projects);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Single Lenis smooth-scroll lifecycle with anchor support & reduced-motion guard
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchor = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -88 });
      }
    };

    document.addEventListener('click', onAnchor);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchor);
      lenis.destroy();
    };
  }, []);

  // Text-mask and section reveals via IntersectionObserver
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return undefined;

    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending');
      } else {
        el.classList.add('is-visible');
      }
    });

    const heroTitle = document.querySelector('.hero__title');
    if (heroTitle) {
      heroTitle.classList.remove('is-visible');
      heroTitle.classList.add('is-pending');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          heroTitle.classList.remove('is-pending');
          heroTitle.classList.add('is-visible');
        });
      });
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    els.forEach((el) => {
      if (el.classList.contains('is-pending')) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const cases = useMemo(() => mergeCases(liveProjects), [liveProjects]);

  return (
    <>
      <AuroraBackground />
      <CustomCursor />
      <PillNav />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <BentoGrid featuredProject={cases[0]} />
        <SelectedWork
          projects={cases}
          onBuildSimilar={(title) =>
            setBriefPrefill(`I saw "${title}" and want to build something similar: `)
          }
        />
        <ProcessTimeline />
        <EnquireSection prefillText={briefPrefill} />
      </main>
      <FooterSection />
    </>
  );
}
