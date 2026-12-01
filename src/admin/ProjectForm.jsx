import { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Star, Trash2 } from 'lucide-react';
import {
  fetchAdminTable,
  createRecord,
  updateRecord,
  deleteRecord,
  uploadStorageFile,
} from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText } from '../lib/validation';

const EMPTY_PROJECT = {
  title: '',
  short_description: '',
  full_description: '',
  category: 'Data Analytics',
  technologies: '',
  main_image_url: '',
  gallery_images: [],
  github_url: '',
  live_demo_url: '',
  project_date: '2026',
  is_featured: false,
  is_published: true,
  sort_order: 0,
};

export default function ProjectForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadItems = async () => {
    try {
      const data = await fetchAdminTable('projects', 'sort_order');
      setItems(data);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleMainImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadStorageFile('project-images', file, { kind: 'image', maxSizeMB: 10 });
      setForm((prev) => ({ ...prev, main_image_url: url }));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(
        files.map((f) => uploadStorageFile('project-images', f, { kind: 'image', maxSizeMB: 10 }))
      );
      setForm((prev) => ({
        ...prev,
        gallery_images: [...(prev.gallery_images || []), ...urls],
      }));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const techArray =
        typeof form.technologies === 'string'
          ? form.technologies.split(',').map((t) => t.trim()).filter(Boolean)
          : form.technologies;

      const payload = {
        title: sanitizeText(form.title, 180),
        short_description: sanitizeText(form.short_description, 400),
        full_description: sanitizeText(form.full_description, 5000),
        category: sanitizeText(form.category, 80),
        technologies: techArray,
        main_image_url: form.main_image_url,
        gallery_images: form.gallery_images || [],
        github_url: form.github_url.trim(),
        live_demo_url: form.live_demo_url.trim(),
        project_date: sanitizeText(form.project_date, 40),
        is_featured: Boolean(form.is_featured),
        is_published: Boolean(form.is_published),
        sort_order: Number(form.sort_order) || 0,
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        await updateRecord('projects', editingId, payload);
        setMessage({ type: 'success', text: 'Project updated.' });
      } else {
        await createRecord('projects', payload);
        setMessage({ type: 'success', text: 'Project added.' });
      }

      setForm(EMPTY_PROJECT);
      setEditingId(null);
      await loadItems();
      await refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (proj) => {
    setEditingId(proj.id);
    setForm({
      ...proj,
      technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '',
      gallery_images: proj.gallery_images || [],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteRecord('projects', id);
      await loadItems();
      await refresh();
      setMessage({ type: 'success', text: 'Project deleted.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const toggleField = async (proj, field) => {
    try {
      await updateRecord('projects', proj.id, { [field]: !proj[field] });
      await loadItems();
      await refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Projects Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
          {editingId ? 'Edit Project' : 'Add New Project'}
        </h2>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Category</label>
            <input
              className="form-input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              value={form.project_date}
              onChange={(e) => setForm({ ...form, project_date: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Technologies (comma-separated)</label>
            <input
              className="form-input"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
              placeholder="SQL, Excel, Power BI"
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Short Description</label>
          <input
            className="form-input"
            value={form.short_description}
            onChange={(e) => setForm({ ...form, short_description: e.target.value })}
            required
          />
        </div>

        <div className="form-field">
          <label className="form-label">Full Description</label>
          <textarea
            className="form-textarea"
            value={form.full_description}
            onChange={(e) => setForm({ ...form, full_description: e.target.value })}
          />
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">GitHub URL</label>
            <input
              className="form-input"
              value={form.github_url}
              onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Live Demo URL</label>
            <input
              className="form-input"
              value={form.live_demo_url}
              onChange={(e) => setForm({ ...form, live_demo_url: e.target.value })}
            />
          </div>
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Main Cover Image</label>
            <input type="file" accept="image/*" className="form-input" onChange={handleMainImage} />
            {form.main_image_url && (
              <img src={form.main_image_url} alt="Cover preview" className="upload-preview" />
            )}
          </div>
          <div className="form-field">
            <label className="form-label">Gallery Images (multiple)</label>
            <input
              type="file"
              accept="image/*"
              multiple
              className="form-input"
              onChange={handleGalleryUpload}
            />
            {uploading && <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>Uploading...</span>}
            {form.gallery_images?.length > 0 && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {form.gallery_images.length} gallery image(s) attached
              </span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
          <label className="form-checkbox-row">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            />
            <span>Published</span>
          </label>
          <label className="form-checkbox-row">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
            />
            <span>Featured</span>
          </label>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_PROJECT);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '16px' }}>
          Existing Projects ({items.length})
        </h2>
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading...</p>
        ) : items.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No projects added yet.</p>
        ) : (
          <div className="admin-list">
            {items.map((proj) => (
              <div key={proj.id} className="admin-list-item">
                <div>
                  <div style={{ fontWeight: 600 }}>{proj.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {proj.category} · {proj.project_date} · {proj.is_published ? 'Published' : 'Draft'}
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="admin-btn-icon"
                    onClick={() => toggleField(proj, 'is_featured')}
                    title="Toggle Featured"
                  >
                    <Star size={14} fill={proj.is_featured ? 'currentColor' : 'none'} />
                    <span>{proj.is_featured ? 'Featured' : 'Feature'}</span>
                  </button>
                  <button
                    type="button"
                    className="admin-btn-icon"
                    onClick={() => toggleField(proj, 'is_published')}
                  >
                    {proj.is_published ? <Eye size={14} /> : <EyeOff size={14} />}
                    <span>{proj.is_published ? 'Published' : 'Hidden'}</span>
                  </button>
                  <button type="button" className="admin-btn-icon" onClick={() => handleEdit(proj)}>
                    <Edit2 size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="admin-btn-icon admin-btn-danger"
                    onClick={() => handleDelete(proj.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
