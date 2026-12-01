import { useEffect, useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import {
  fetchAdminTable,
  createRecord,
  updateRecord,
  deleteRecord,
  uploadStorageFile,
} from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText } from '../lib/validation';

const EMPTY_CERT = {
  name: '',
  organization: '',
  issue_date: '',
  image_url: '',
  pdf_url: '',
  verification_url: '',
  description: '',
  is_published: true,
  sort_order: 1,
};

export default function CertificateForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_CERT);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setItems(await fetchAdminTable('certificates', 'sort_order'));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e, field, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadStorageFile('certificate-files', file, { kind, maxSizeMB: 10 });
      setForm((prev) => ({ ...prev, [field]: url }));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const payload = {
        name: sanitizeText(form.name, 160),
        organization: sanitizeText(form.organization, 160),
        issue_date: sanitizeText(form.issue_date, 40),
        image_url: form.image_url,
        pdf_url: form.pdf_url,
        verification_url: form.verification_url.trim(),
        description: sanitizeText(form.description, 800),
        is_published: Boolean(form.is_published),
        sort_order: Number(form.sort_order) || 0,
      };

      if (editingId) {
        await updateRecord('certificates', editingId, payload);
        setMessage({ type: 'success', text: 'Certificate updated.' });
      } else {
        await createRecord('certificates', payload);
        setMessage({ type: 'success', text: 'Certificate added.' });
      }

      setForm(EMPTY_CERT);
      setEditingId(null);
      await load();
      await refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Certificates Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Certificate Name</label>
            <input
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Organization</label>
            <input
              className="form-input"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              value={form.issue_date}
              onChange={(e) => setForm({ ...form, issue_date: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Verification URL</label>
            <input
              className="form-input"
              value={form.verification_url}
              onChange={(e) => setForm({ ...form, verification_url: e.target.value })}
            />
          </div>
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Certificate Image</label>
            <input
              type="file"
              accept="image/*"
              className="form-input"
              onChange={(e) => handleUpload(e, 'image_url', 'image')}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Certificate PDF</label>
            <input
              type="file"
              accept="application/pdf"
              className="form-input"
              onChange={(e) => handleUpload(e, 'pdf_url', 'pdf')}
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <label className="form-checkbox-row">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
          />
          <span>Published</span>
        </label>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Certificate' : 'Add Certificate'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_CERT);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <div className="admin-list">
          {items.map((item) => (
            <div key={item.id} className="admin-list-item">
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {item.organization} · {item.issue_date}
                </div>
              </div>
              <div className="admin-item-actions">
                <button
                  type="button"
                  className="admin-btn-icon"
                  onClick={() => {
                    setEditingId(item.id);
                    setForm(item);
                  }}
                >
                  <Edit2 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="admin-btn-icon admin-btn-danger"
                  onClick={async () => {
                    if (!window.confirm('Delete certificate?')) return;
                    await deleteRecord('certificates', item.id);
                    await load();
                    await refresh();
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
