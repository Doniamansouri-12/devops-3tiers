import React, { useEffect, useState } from 'react';

const API = '/api/items';

const styles = {
  page: { maxWidth: 720, margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: 16 },
  form: { display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  input: { padding: 8, flex: 1, minWidth: 160 },
  btn: { padding: '8px 14px', cursor: 'pointer' },
  card: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    border: '1px solid #ddd', borderRadius: 6, padding: 12, marginBottom: 8,
  },
  error: { color: 'crimson', marginBottom: 12 },
};

export default function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await fetch(API);
      setItems(await res.json());
      setError('');
    } catch (e) {
      setError('Impossible de joindre l’API');
    }
  };

  useEffect(() => { load(); }, []);

  const reset = () => { setTitle(''); setDescription(''); setEditingId(null); };

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const url = editingId ? `${API}/${editingId}` : API;
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    if (!res.ok) { setError((await res.json()).error || 'Erreur'); return; }
    reset();
    load();
  };

  const toggle = async (item) => {
    await fetch(`${API}/${item._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !item.done }),
    });
    load();
  };

  const remove = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  };

  const edit = (item) => {
    setEditingId(item._id);
    setTitle(item.title);
    setDescription(item.description || '');
  };

  return (
    <div style={styles.page}>
      <h1>Gestion des tâches (React / Node / MongoDB)</h1>
      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={submit} style={styles.form}>
        <input style={styles.input} placeholder="Titre" value={title}
               onChange={(e) => setTitle(e.target.value)} />
        <input style={styles.input} placeholder="Description" value={description}
               onChange={(e) => setDescription(e.target.value)} />
        <button style={styles.btn} type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
        {editingId && <button style={styles.btn} type="button" onClick={reset}>Annuler</button>}
      </form>

      {items.length === 0 && <p>Aucune tâche.</p>}
      {items.map((item) => (
        <div key={item._id} style={styles.card}>
          <div>
            <strong style={{ textDecoration: item.done ? 'line-through' : 'none' }}>
              {item.title}
            </strong>
            <div style={{ color: '#666' }}>{item.description}</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={styles.btn} onClick={() => toggle(item)}>
              {item.done ? 'Réouvrir' : 'Terminer'}
            </button>
            <button style={styles.btn} onClick={() => edit(item)}>Éditer</button>
            <button style={styles.btn} onClick={() => remove(item._id)}>Supprimer</button>
          </div>
        </div>
      ))}
    </div>
  );
}
