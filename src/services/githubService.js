const USERNAME = 'ipankexe';
const CACHE_KEY = 'portfolio_github_repos_cache_v2';
const CACHE_TTL_MS = 30 * 60 * 1000;

export const fallbackRepos = [
  {
    name: 'alir-money-tracker',
    description: 'Alir: Personal Finance & Cashflow Tracker built with Next.js, TypeScript, Tailwind CSS, and Recharts.',
    language: 'TypeScript',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/alir-money-tracker',
    homepage: 'https://alirmoneytracker.vercel.app',
    updated_at: '2026-11-25T05:39:02Z',
    fork: false,
    topics: ['nextjs', 'typescript', 'tailwindcss', 'recharts', 'vitest'],
  },
  {
    name: 'pos-kulu-asri',
    description: 'Sistem kasir restoran (POS), pemesanan mandiri meja (QR Self-Order), dan dashboard analitik finansial untuk Rumah Makan Kulu Asri.',
    language: 'PHP / Blade',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/pos-kulu-asri',
    homepage: null,
    updated_at: '2026-10-04T12:38:38Z',
    fork: false,
    topics: ['laravel-12', 'pos-system', 'chartjs', 'mysql', 'qr-order'],
  },
  {
    name: 'pos-bergegaz',
    description: 'Lightweight, mobile-first Point of Sales system for street coffee with cash shift reconciliation and atomic void rollbacks.',
    language: 'PHP / Laravel',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/pos-bergegaz',
    homepage: null,
    updated_at: '2026-10-04T12:36:12Z',
    fork: false,
    topics: ['laravel-12', 'pwa', 'pos', 'mobile-first', 'tailwind-v4', 'phpunit'],
  },
  {
    name: 'webdamkar',
    description: 'Sistem Informasi Dinas Pemadam Kebakaran Kota Semarang berbasis website (proyek magang Diskominfo).',
    language: 'JavaScript',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/webdamkar',
    homepage: null,
    updated_at: '2025-07-29T17:39:38Z',
    fork: false,
    topics: ['react-19', 'express', 'mongodb', 'diskominfo', 'vite'],
  },
  {
    name: 'ticketing_app',
    description: 'Project capstone Bimkar Laravel Ticketing app: event catalog and ticket booking platform.',
    language: 'PHP / Blade',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/ticketing_app',
    homepage: null,
    updated_at: '2026-01-24T05:08:48Z',
    fork: false,
    topics: ['laravel', 'ticket-booking', 'mysql', 'blade'],
  },
  {
    name: 'ML-A11202214681-UAS',
    description: 'Face tracking and computer vision project with image data augmentation and Django web integration.',
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/ML-A11202214681-UAS',
    homepage: null,
    updated_at: '2024-07-23T07:04:07Z',
    fork: false,
    topics: ['computer-vision', 'deep-learning', 'python', 'django'],
  },
  {
    name: 'DataMining24',
    description: 'Academic data mining pipelines: data cleaning, missing value handling, and exploratory data analysis.',
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    html_url: 'https://github.com/ipankexe/DataMining24',
    homepage: null,
    updated_at: '2024-10-31T18:03:40Z',
    fork: false,
    topics: ['data-mining', 'python', 'eda', 'pandas'],
  },
];

export async function fetchUserRepos(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp, data } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_TTL_MS && Array.isArray(data) && data.length > 0) {
          return { repos: data, isFallback: false, fromCache: true };
        }
      }
    } catch (e) {
      console.warn('GitHub cache read error', e);
    }
  }

  try {
    const res = await fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=15`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!res.ok) {
      throw new Error(`GitHub API responded with status ${res.status}`);
    }

    const repos = await res.json();
    if (!Array.isArray(repos)) {
      throw new Error('Invalid response structure');
    }

    const filtered = repos
      .filter((r) => !r.fork)
      .map((r) => {
        const verified = fallbackRepos.find((f) => f.name === r.name);
        return {
          name: r.name,
          description: r.description || verified?.description || 'Public repository by ipankexe',
          language: r.language || verified?.language || 'Code',
          stargazers_count: r.stargazers_count || 0,
          html_url: r.html_url,
          homepage: r.homepage || verified?.homepage || null,
          updated_at: r.pushed_at || r.updated_at,
          topics: r.topics || verified?.topics || [],
        };
      });

    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data: filtered })
      );
    } catch (e) {
      console.warn('GitHub cache write error', e);
    }

    return { repos: filtered, isFallback: false, fromCache: false };
  } catch (error) {
    console.warn('GitHub API request failed, switching to verified fallback data:', error.message);
    return { repos: fallbackRepos, isFallback: true, fromCache: false, error: error.message };
  }
}
