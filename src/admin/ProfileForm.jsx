import { useEffect, useState } from 'react';
import {
  fetchAdminTable,
  updateRecord,
  createRecord,
  uploadStorageFile,
} from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText, isValidUrl } from '../lib/validation';

export default function ProfileForm() {
  const { refresh } = usePortfolio();
  const [form, setForm] = useState({
    id: null,
    name: '',
    title: '',
    hero_statement: '',
    bio: '',
    profile_image_url: '',
    cv_url: '',
    email: '',
    whatsapp: '',
    location: '',
    linkedin_url: '',
    github_url: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchAdminTable('profiles', null)
      .then((rows) => {
        if (rows[0]) setForm(rows[0]);
      })
      .catch((err) => setMessage({ type: 'error', text: err.message }))
      .finally(() => setLoading(false));
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setMessage({ type: '', text: '' });
    try {
      const url = await uploadStorageFile('profile-images', file, { kind: 'image', maxSizeMB: 5 });
      setForm((prev) => ({ ...prev, profile_image_url: url }));
      setMessage({ type: 'success', text: 'Profile image uploaded. Save profile to apply.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingImg(false);
    }
  };

  const handleCvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    setMessage({ type: '', text: '' });
    try {
      const url = await uploadStorageFile('cv-files', file, { kind: 'pdf', maxSizeMB: 10 });
      setForm((prev) => ({ ...prev, cv_url: url }));
      setMessage({ type: 'success', text: 'CV PDF uploaded. Save profile to apply.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setUploadingCv(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!isValidUrl(form.linkedin_url) || !isValidUrl(form.github_url)) {
      setMessage({ type: 'error', text: 'Please enter valid http(s) URLs for LinkedIn/GitHub.' });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: sanitizeText(form.name, 120),
        title: sanitizeText(form.title, 180),
        hero_statement: sanitizeText(form.hero_statement, 300),
        bio: sanitizeText(form.bio, 2000),
        profile_image_url: form.profile_image_url,
        cv_url: form.cv_url,
        email: sanitizeText(form.email, 160),
        whatsapp: sanitizeText(form.whatsapp, 200),
        location: sanitizeText(form.location, 160),
        linkedin_url: form.linkedin_url.trim(),
        github_url: form.github_url.trim(),
        updated_at: new Date().toISOString(),
      };

      if (form.id) {
        const updated = await updateRecord('profiles', form.id, payload);
        setForm(updated);
      } else {
        const created = await createRecord('profiles', payload);
        setForm(created);
      }
      await refresh();
      setMessage({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p style={{ color: 'var(--text-secondary)' }}>Loading profile...</p>;

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Profile Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Professional Title</label>
            <input
              className="form-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Hero Statement</label>
          <input
            className="form-input"
            value={form.hero_statement}
            onChange={(e) => setForm({ ...form, hero_statement: e.target.value })}
            required
          />
        </div>

        <div className="form-field">
          <label className="form-label">About Bio</label>
          <textarea
            className="form-textarea"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            required
          />
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">WhatsApp URL</label>
            <input
              className="form-input"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Location</label>
            <input
              className="form-input"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">LinkedIn URL</label>
            <input
              className="form-input"
              value={form.linkedin_url || ''}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              placeholder="https://linkedin.com/in/..."
            />
          </div>
          <div className="form-field">
            <label className="form-label">GitHub URL</label>
            <input
              className="form-input"
              value={form.github_url || ''}
              onChange={(e) => setForm({ ...form, github_url: e.target.value })}
              placeholder="https://github.com/..."
            />
          </div>
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Profile Image (JPG/PNG/WebP, max 5MB)</label>
            <input type="file" accept="image/*" className="form-input" onChange={handleImageUpload} />
            {uploadingImg && <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>Uploading...</span>}
            {form.profile_image_url && (
              <img src={form.profile_image_url} alt="Profile preview" className="upload-preview" />
            )}
          </div>

          <div className="form-field">
            <label className="form-label">CV PDF (PDF, max 10MB)</label>
            <input type="file" accept="application/pdf" className="form-input" onChange={handleCvUpload} />
            {uploadingCv && <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>Uploading...</span>}
            {form.cv_url && (
              <a
                href={form.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.82rem', color: 'var(--accent)', marginTop: '6px' }}
              >
                Current CV: {form.cv_url.split('/').pop()}
              </a>
            )}
          </div>
        </div>

        <div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
