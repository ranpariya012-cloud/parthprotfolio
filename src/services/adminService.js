import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { validateFile } from '../lib/validation';
import { readLocalDb, writeLocalDb } from '../lib/localStore';

const LOCAL_SESSION_KEY = 'parth_local_admin_session';
const LOCAL_ADMIN_DIGEST =
  'dc6f0fcbf811a07773f129a1e2a55760124ebaec8f12ece3accb71f5993e743e';

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getLocalAdminSession() {
  try {
    const raw = sessionStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function signInWithUsernameOrEmail(identifier, password) {
  const trimmed = identifier.trim();

  if (!trimmed || !password) {
    throw new Error('Username/email and password are required.');
  }

  if (!isSupabaseConfigured || !supabase) {
    const digest = await sha256Hex(`${trimmed.toLowerCase()}:${password}`);
    if (digest !== LOCAL_ADMIN_DIGEST) {
      throw new Error('Invalid credentials.');
    }
    const localSession = {
      user: { id: 'local-admin', email: 'ranpariya012@gmail.com', role: 'admin' },
      mode: 'local',
    };
    sessionStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localSession));
    window.dispatchEvent(new Event('local-auth-change'));
    return localSession;
  }

  let emailToUse = trimmed;

  if (!trimmed.includes('@')) {
    const { data: resolvedEmail, error: rpcError } = await supabase.rpc('resolve_admin_email', {
      p_username: trimmed,
    });

    if (rpcError || !resolvedEmail) {
      throw new Error('Invalid credentials.');
    }
    emailToUse = resolvedEmail;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailToUse,
    password,
  });

  if (error) {
    throw new Error('Invalid credentials.');
  }

  return data;
}

export async function signOutAdmin() {
  sessionStorage.removeItem(LOCAL_SESSION_KEY);
  window.dispatchEvent(new Event('local-auth-change'));
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadStorageFile(bucket, file, { kind = 'image', maxSizeMB = 5 } = {}) {
  const check = validateFile(file, { kind, maxSizeMB });
  if (!check.valid) {
    throw new Error(check.error);
  }

  if (!isSupabaseConfigured || !supabase) {
    return fileToDataUrl(file);
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage.from(bucket).upload(safeName, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (uploadError) {
    throw new Error('File upload failed. Please check storage permissions.');
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(safeName);
  return data.publicUrl;
}

export async function fetchAdminTable(table, orderColumn = 'sort_order') {
  if (!isSupabaseConfigured || !supabase) {
    const db = readLocalDb();
    const rows = [...(db[table] || [])];
    if (orderColumn) {
      rows.sort((a, b) => (a[orderColumn] ?? 0) - (b[orderColumn] ?? 0));
    }
    return rows;
  }

  let query = supabase.from(table).select('*');
  if (orderColumn) {
    query = query.order(orderColumn, { ascending: true });
  }
  const { data, error } = await query;
  if (error) throw new Error(`Failed to load ${table}.`);
  return data || [];
}

export async function createRecord(table, payload) {
  if (!isSupabaseConfigured || !supabase) {
    const db = readLocalDb();
    const record = {
      ...payload,
      id: `${table}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      created_at: new Date().toISOString(),
    };
    db[table] = [...(db[table] || []), record];
    writeLocalDb(db);
    return record;
  }

  const { data, error } = await supabase.from(table).insert([payload]).select().single();
  if (error) throw new Error(`Failed to create record in ${table}.`);
  return data;
}

export async function updateRecord(table, id, payload) {
  if (!isSupabaseConfigured || !supabase) {
    const db = readLocalDb();
    let updatedRecord = null;
    db[table] = (db[table] || []).map((row) => {
      if (row.id === id) {
        updatedRecord = { ...row, ...payload };
        return updatedRecord;
      }
      return row;
    });
    writeLocalDb(db);
    return updatedRecord;
  }

  const { data, error } = await supabase.from(table).update(payload).eq('id', id).select().single();
  if (error) throw new Error(`Failed to update record in ${table}.`);
  return data;
}

export async function deleteRecord(table, id) {
  if (!isSupabaseConfigured || !supabase) {
    const db = readLocalDb();
    db[table] = (db[table] || []).filter((row) => row.id !== id);
    writeLocalDb(db);
    return;
  }

  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw new Error(`Failed to delete record from ${table}.`);
}
