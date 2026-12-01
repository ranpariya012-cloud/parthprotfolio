import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { readLocalDb } from '../lib/localStore';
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

function getLocalPortfolioData() {
  const db = readLocalDb();
  return {
    profile: db.profiles?.[0] || DEFAULT_PROFILE,
    settings: db.site_settings?.[0] || DEFAULT_SETTINGS,
    skills: (db.skills || DEFAULT_SKILLS)
      .filter((s) => s.is_active !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    experience: (db.experience || DEFAULT_EXPERIENCE)
      .filter((e) => e.is_published !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    education: (db.education || DEFAULT_EDUCATION)
      .filter((e) => e.is_published !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    projects: (db.projects || DEFAULT_PROJECTS)
      .filter((p) => p.is_published !== false)
      .sort((a, b) => Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured)) || (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    certificates: (db.certificates || DEFAULT_CERTIFICATES)
      .filter((c) => c.is_published !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    services: (db.services || DEFAULT_SERVICES)
      .filter((s) => s.is_active !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    source: 'local',
  };
}

export async function fetchPortfolioData() {
  if (!isSupabaseConfigured || !supabase) {
    return getLocalPortfolioData();
  }

  try {
    const [
      profileRes,
      settingsRes,
      skillsRes,
      expRes,
      eduRes,
      projRes,
      certRes,
      srvRes,
    ] = await Promise.all([
      supabase.from('profiles').select('*').limit(1).maybeSingle(),
      supabase.from('site_settings').select('*').limit(1).maybeSingle(),
      supabase
        .from('skills')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('experience')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('education')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('projects')
        .select('*')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('sort_order', { ascending: true }),
      supabase
        .from('certificates')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
    ]);

    return {
      profile: profileRes.data || DEFAULT_PROFILE,
      settings: settingsRes.data || DEFAULT_SETTINGS,
      skills: skillsRes.data?.length ? skillsRes.data : DEFAULT_SKILLS,
      experience: expRes.data?.length ? expRes.data : DEFAULT_EXPERIENCE,
      education: eduRes.data?.length ? eduRes.data : DEFAULT_EDUCATION,
      projects: projRes.data || DEFAULT_PROJECTS,
      certificates: certRes.data?.length ? certRes.data : DEFAULT_CERTIFICATES,
      services: srvRes.data?.length ? srvRes.data : DEFAULT_SERVICES,
      source: 'supabase',
    };
  } catch {
    return getLocalPortfolioData();
  }
}

export async function fetchProjectById(id) {
  if (!isSupabaseConfigured || !supabase) {
    const db = readLocalDb();
    return (db.projects || []).find((p) => p.id === id && p.is_published !== false) || null;
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .eq('is_published', true)
      .maybeSingle();

    if (error) return null;
    return data;
  } catch {
    return null;
  }
}
