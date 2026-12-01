import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchPortfolioData } from '../services/portfolioService';
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCE,
  DEFAULT_EDUCATION,
  DEFAULT_PROJECTS,
  DEFAULT_CERTIFICATES,
  DEFAULT_SERVICES,
} from '../data/defaultData';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState({
    profile: DEFAULT_PROFILE,
    settings: DEFAULT_SETTINGS,
    skills: DEFAULT_SKILLS,
    experience: DEFAULT_EXPERIENCE,
    education: DEFAULT_EDUCATION,
    projects: DEFAULT_PROJECTS,
    certificates: DEFAULT_CERTIFICATES,
    services: DEFAULT_SERVICES,
    source: 'local',
  });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const result = await fetchPortfolioData();
    setData(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (data.settings?.accent_color) {
      document.documentElement.style.setProperty('--accent', data.settings.accent_color);
    }
    if (data.settings?.site_title) {
      document.title = data.settings.site_title;
    }
  }, [data.settings]);

  return (
    <PortfolioContext.Provider value={{ ...data, loading, refresh }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
