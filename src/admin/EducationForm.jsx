import { useEffect, useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import {
  fetchAdminTable,
  createRecord,
  updateRecord,
  deleteRecord,
} from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText } from '../lib/validation';

const EMPTY_EDU = {
  institution: '',
  degree: '',
  start_year: '',
  end_year: '',
  score: '',
  description: '',
  sort_order: 1,
  is_published: true,
};

export default function EducationForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_EDU);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setItems(await fetchAdminTable('education', 'sort_order'));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const payload = {
        institution: sanitizeText(form.institution, 180),
        degree: sanitizeText(form.degree, 160),
        start_year: sanitizeText(form.start_year, 20),
        end_year: sanitizeText(form.end_year, 20),
        score: sanitizeText(form.score, 60),
        description: sanitizeText(form.description, 400),
        sort_order: Number(form.sort_order) || 0,
        is_published: Boolean(form.is_published),
      };

      if (editingId) {
        await updateRecord('education', editingId, payload);
        setMessage({ type: 'success', text: 'Education updated.' });
      } else {
        await createRecord('education', payload);
        setMessage({ type: 'success', text: 'Education added.' });
      }

      setForm(EMPTY_EDU);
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
        <h1 className="admin-title">Education Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Institution</label>
            <input
              className="form-input"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Degree / Program</label>
            <input
              className="form-input"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Start Year</label>
            <input
              className="form-input"
              value={form.start_year}
              onChange={(e) => setForm({ ...form, start_year: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">End Year</label>
            <input
              className="form-input"
              value={form.end_year}
              onChange={(e) => setForm({ ...form, end_year: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Score / CGPA</label>
            <input
              className="form-input"
              value={form.score}
              onChange={(e) => setForm({ ...form, score: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Order</label>
            <input
              type="number"
              className="form-input"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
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

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Education' : 'Add Education'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_EDU);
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
                <div style={{ fontWeight: 600 }}>
                  {item.degree} — {item.institution}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {item.start_year}–{item.end_year} {item.score ? `· ${item.score}` : ''}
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
                    if (!window.confirm('Delete education entry?')) return;
                    await deleteRecord('education', item.id);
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
