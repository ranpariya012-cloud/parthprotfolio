import { useEffect, useState } from 'react';
import { fetchAdminTable, updateRecord, createRecord } from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText } from '../lib/validation';

export default function SettingsForm() {
  const { refresh } = usePortfolio();
  const [form, setForm] = useState({
    id: null,
    site_title: '',
    seo_description: '',
    accent_color: '#22d3ee',
    email: '',
    whatsapp: '',
    location: '',
    linkedin_url: '',
    github_url: '',
    hero_statement: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchAdminTable('site_settings', null)
      .then((rows) => {
        if (rows[0]) setForm(rows[0]);
      })
      .catch((err) => setMessage({ type: 'error', text: err.message }))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const payload = {
        site_title: sanitizeText(form.site_title, 180),
        seo_description: sanitizeText(form.seo_description, 400),
        accent_color: form.accent_color || '#22d3ee',
        email: sanitizeText(form.email, 160),
        whatsapp: sanitizeText(form.whatsapp, 200),
        location: sanitizeText(form.location, 160),
        linkedin_url: (form.linkedin_url || '').trim(),
        github_url: (form.github_url || '').trim(),
        hero_statement: sanitizeText(form.hero_statement, 300),
        updated_at: new Date().toISOString(),
      };

      if (form.id) {
        const updated = await updateRecord('site_settings', form.id, payload);
        setForm(updated);
      } else {
        const created = await createRecord('site_settings', payload);
        setForm(created);
      }
      await refresh();
      setMessage({ type: 'success', text: 'Site settings saved.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p style={{ color: 'var(--text-secondary)' }}>Loading settings...</p>;

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Site Settings</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-field">
          <label className="form-label">Site Title</label>
          <input
            className="form-input"
            value={form.site_title}
            onChange={(e) => setForm({ ...form, site_title: e.target.value })}
            required
          />
        </div>

        <div className="form-field">
          <label className="form-label">SEO Meta Description</label>
          <textarea
            className="form-textarea"
            value={form.seo_description}
            onChange={(e) => setForm({ ...form, seo_description: e.target.value })}
          />
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Accent Color</label>
            <input
              type="color"
              className="form-input"
              style={{ height: '44px', padding: '4px' }}
              value={form.accent_color || '#22d3ee'}
              onChange={(e) => setForm({ ...form, accent_color: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Hero Text</label>
            <input
              className="form-input"
              value={form.hero_statement}
              onChange={(e) => setForm({ ...form, hero_statement: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">WhatsApp Link</label>
            <input
              className="form-input"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Location</label>
            <input
              className="form-input"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">LinkedIn URL</label>
            <input
              className="form-input"
              value={form.linkedin_url || ''}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
            />
          </div>
        </div>

        <div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
