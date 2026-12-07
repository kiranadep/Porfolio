export const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://127.0.0.1:8000/api'
    : 'https://porfolio-jsfz.onrender.com/api');

export const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, '');

export function resolveMediaUrl(path) {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('/images/') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }
  return `${BACKEND_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

const escapeXml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export function generateProjectPlate(title = 'Project', type = 'Client Build') {
  const cleanTitle = (title || 'Project').trim();
  const shortTitle = cleanTitle.length > 30 ? `${cleanTitle.slice(0, 28)}…` : cleanTitle;
  const words = cleanTitle.split(/\s+/).filter(Boolean);
  const initials =
    words
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'KA';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#171726"/>
        <stop offset="100%" stop-color="#221e33"/>
      </linearGradient>
      <radialGradient id="orb" cx="78%" cy="22%" r="55%">
        <stop offset="0%" stop-color="#f28c45" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#f28c45" stop-opacity="0"/>
      </radialGradient>
      <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
        <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="960" height="540" fill="url(#bg)"/>
    <rect width="960" height="540" fill="url(#grid)"/>
    <rect width="960" height="540" fill="url(#orb)"/>
    <rect x="442" y="130" width="76" height="76" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(242,140,69,0.55)" stroke-width="1.5"/>
    <text x="480" y="178" text-anchor="middle" font-family="system-ui, sans-serif" font-size="28" font-weight="600" fill="#f3f4f8">${escapeXml(initials)}</text>
    <text x="480" y="256" text-anchor="middle" font-family="monospace" font-size="15" fill="#f28c45">${escapeXml(type)}</text>
    <text x="480" y="308" text-anchor="middle" font-family="system-ui, sans-serif" font-size="32" font-weight="600" fill="#f3f4f8">${escapeXml(shortTitle)}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function pingHealth() {
  if (typeof fetch === 'undefined') return;
  fetch(`${API_BASE_URL}/health/`, { method: 'GET', keepalive: true }).catch(() => {
    // Non-blocking wake-up ping for Render/Neon
  });
}

export async function getPortfolioData() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    const response = await fetch(`${API_BASE_URL}/portfolio/`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    return {
      profile: data.profile || null,
      projects: Array.isArray(data.projects) ? data.projects : [],
      isLive: true,
    };
  } catch {
    return { profile: null, projects: [], isLive: false };
  }
}

async function postContact(payload) {
  const response = await fetch(`${API_BASE_URL}/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
  return response.json();
}

export async function submitContactWithRetry(payload) {
  try {
    return await postContact(payload);
  } catch (firstError) {
    await new Promise((r) => setTimeout(r, 900));
    try {
      return await postContact(payload);
    } catch {
      throw firstError;
    }
  }
}
