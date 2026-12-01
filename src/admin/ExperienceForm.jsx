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

const EMPTY_EXP = {
  company: '',
  role: '',
  start_date: '',
  end_date: '',
  description: '',
  bullets: '',
  sort_order: 1,
  is_published: true,
};

export default function ExperienceForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_EXP);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setItems(await fetchAdminTable('experience', 'sort_order'));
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
      const bulletsArr =
        typeof form.bullets === 'string'
          ? form.bullets.split('\n').map((b) => b.trim()).filter(Boolean)
          : form.bullets;

      const payload = {
        company: sanitizeText(form.company, 160),
        role: sanitizeText(form.role, 160),
        start_date: sanitizeText(form.start_date, 40),
        end_date: sanitizeText(form.end_date, 40),
        description: sanitizeText(form.description, 1000),
        bullets: bulletsArr,
        sort_order: Number(form.sort_order) || 0,
        is_published: Boolean(form.is_published),
      };

      if (editingId) {
        await updateRecord('experience', editingId, payload);
        setMessage({ type: 'success', text: 'Experience updated.' });
      } else {
        await createRecord('experience', payload);
        setMessage({ type: 'success', text: 'Experience added.' });
      }

      setForm(EMPTY_EXP);
      setEditingId(null);
      await load();
      await refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      ...item,
      bullets: Array.isArray(item.bullets) ? item.bullets.join('\n') : '',
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    await deleteRecord('experience', id);
    await load();
    await refresh();
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Experience Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Company</label>
            <input
              className="form-input"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Role</label>
            <input
              className="form-input"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Start Date</label>
            <input
              className="form-input"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">End Date</label>
            <input
              className="form-input"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              required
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
          <label className="form-label">Bullet Points (one per line)</label>
          <textarea
            className="form-textarea"
            value={form.bullets}
            onChange={(e) => setForm({ ...form, bullets: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Experience' : 'Add Experience'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_EXP);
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
                  {item.role} — {item.company}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {item.start_date} – {item.end_date} · Order: {item.sort_order}
                </div>
              </div>
              <div className="admin-item-actions">
                <button type="button" className="admin-btn-icon" onClick={() => handleEdit(item)}>
                  <Edit2 size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="admin-btn-icon admin-btn-danger"
                  onClick={() => handleDelete(item.id)}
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
