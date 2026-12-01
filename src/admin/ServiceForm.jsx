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

const EMPTY_SERVICE = {
  title: '',
  description: '',
  icon: 'Database',
  sort_order: 1,
  is_active: true,
};

export default function ServiceForm() {
  const { refresh } = usePortfolio();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const load = async () => {
    try {
      setItems(await fetchAdminTable('services', 'sort_order'));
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
        title: sanitizeText(form.title, 100),
        description: sanitizeText(form.description, 500),
        icon: sanitizeText(form.icon, 40),
        sort_order: Number(form.sort_order) || 0,
        is_active: Boolean(form.is_active),
      };

      if (editingId) {
        await updateRecord('services', editingId, payload);
        setMessage({ type: 'success', text: 'Service updated.' });
      } else {
        await createRecord('services', payload);
        setMessage({ type: 'success', text: 'Service added.' });
      }

      setForm(EMPTY_SERVICE);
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
        <h1 className="admin-title">Services Management</h1>
      </div>

      {message.text && (
        <div className={`alert-banner ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card form-grid">
        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="form-label">Service Title</label>
            <input
              className="form-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Icon</label>
            <select
              className="form-select"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            >
              <option value="FileSpreadsheet">FileSpreadsheet</option>
              <option value="Sparkles">Sparkles</option>
              <option value="FileBarChart2">FileBarChart2</option>
              <option value="LineChart">LineChart</option>
              <option value="Database">Database</option>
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

        <div className="form-field">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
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
            {saving ? 'Saving...' : editingId ? 'Update Service' : 'Add Service'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_SERVICE);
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
                <div style={{ fontWeight: 600 }}>{item.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Icon: {item.icon} · Order: {item.sort_order} · {item.is_active ? 'Active' : 'Inactive'}
                </div>
              </div>
              <div className="admin-item-actions">
                <button
                  type="button"
                  className="admin-btn-icon"
                  onClick={async () => {
                    await updateRecord('services', item.id, { is_active: !item.is_active });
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
                    if (!window.confirm('Delete service?')) return;
                    await deleteRecord('services', item.id);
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
