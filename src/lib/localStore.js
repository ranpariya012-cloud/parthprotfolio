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

const STORAGE_KEY = 'parth_portfolio_local_db_v1';

function getInitialDb() {
  return {
    profiles: [DEFAULT_PROFILE],
    site_settings: [DEFAULT_SETTINGS],
    skills: DEFAULT_SKILLS,
    experience: DEFAULT_EXPERIENCE,
    education: DEFAULT_EDUCATION,
    projects: DEFAULT_PROJECTS,
    certificates: DEFAULT_CERTIFICATES,
    services: DEFAULT_SERVICES,
  };
}

export function readLocalDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getInitialDb();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return { ...getInitialDb(), ...parsed };
  } catch {
    return getInitialDb();
  }
}

export function writeLocalDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}
