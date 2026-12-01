import { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Trash2 } from 'lucide-react';
import {
  fetchAdminTable,
  createRecord,
  updateRecord,
  deleteRecord,
} from '../services/adminService';
import { usePortfolio } from '../hooks/usePortfolio';
import { sanitizeText } from '../lib/validation';

const EMPTY_SKILL = {
  name: '',
  category: 'Data Analytics',
  sort_order: 1,
  is_active: true,
};

export default function SkillForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_SKILL);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setItems(await fetchAdminTable('skills', 'sort_order'));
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
        name: sanitizeText(form.name, 80),
        category: sanitizeText(form.category, 80),
        sort_order: Number(form.sort_order) || 0,
        is_active: Boolean(form.is_active),
      };

      if (editingId) {
        await updateRecord('skills', editingId, payload);
        setMessage({ type: 'success', text: 'Skill updated.' });
      } else {
        await createRecord('skills', payload);
        setMessage({ type: 'success', text: 'Skill added.' });
      }

      setForm(EMPTY_SKILL);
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
        <h1 className="admin-title">Skills Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Skill Name</label>
            <input
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="Data Analytics">Data Analytics</option>
              <option value="Excel">Excel</option>
              <option value="Other">Other</option>
            </select>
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

        <label className="form-checkbox-row">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
          />
          <span>Active</span>
        </label>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Add Skill'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_SKILL);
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
                  {item.category} · Order: {item.sort_order} · {item.is_active ? 'Active' : 'Inactive'}
                </div>
              </div>
              <div className="admin-item-actions">
                <button
                  type="button"
                  className="admin-btn-icon"
                  onClick={async () => {
                    await updateRecord('skills', item.id, { is_active: !item.is_active });
                    await load();
                    await refresh();
                  }}
                >
                  {item.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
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
                    if (!window.confirm('Delete skill?')) return;
                    await deleteRecord('skills', item.id);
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
