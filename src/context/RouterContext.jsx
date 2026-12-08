import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ROUTE_META = {
  '/': {
    title: 'Taqnex — Turning Digital Ideas Into Powerful Business Growth',
    description:
      'At Taqnex, we combine technology, creativity, and data-driven strategies to help international businesses build scalable web platforms and achieve measurable growth.',
  },
  '/about-us': {
    title: 'About Us — Taqnex | Your Partner in Digital Sales Growth',
    description:
      'Learn about Taqnex, led by Chairman & Founder Faisal Tauqeer Jam, our 8+ years of experience, 500+ delivered projects, mission, and four-stage growth process.',
  },
  '/services/marketing': {
    title: 'Digital Marketing Services — Taqnex',
    description:
      'Data-driven SEO, Google Ads, Meta Ads, and lead generation strategies built by Taqnex to help international businesses grow visibility and qualified pipeline.',
  },
  '/services/web-development': {
    title: 'Web Development Services — Taqnex',
    description:
      'Custom websites, WordPress & CMS, Shopify & e-commerce, full-stack systems, and UI/UX engineering designed by Taqnex for speed, security, and scale.',
  },
  '/projects': {
    title: 'Portfolio & Projects — Taqnex',
    description:
      'Explore verified web development and e-commerce projects delivered by Taqnex including Hair Matters Store, Hira Ali Store, Carbon Track, and Libaasiyat.',
  },
  '/contact': {
    title: 'Contact Us — Taqnex | Discuss Your Project',
    description:
      'Start a conversation with Taqnex about Web Development or Marketing. Reach us at info@taqnex.com or submit a project inquiry.',
  },
};

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/about-us' ||
    clean === '/services/marketing' ||
    clean === '/services/web-development' ||
    clean === '/projects' ||
    clean === '/contact'
  ) {
    return clean;
  }
  return '/';
}

const RouterContext = createContext(null);

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState(null);
  const [portfolioTrack, setPortfolioTrack] = useState(null);

  useEffect(() => {
    const meta = ROUTE_META[path];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [path]);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to, options) => {
      if (options?.preselectedService) {
        setPreselectedService(options.preselectedService);
      }
      if (options?.portfolioTrack) {
        setPortfolioTrack(options.portfolioTrack);
      }
      if (to !== path) {
        window.history.pushState({}, '', to);
        setPath(to);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [path],
  );

  const clearPreselectedService = useCallback(() => {
    setPreselectedService(null);
  }, []);

  const clearPortfolioTrack = useCallback(() => {
    setPortfolioTrack(null);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        path,
        navigate,
        preselectedService,
        clearPreselectedService,
        portfolioTrack,
        clearPortfolioTrack,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
