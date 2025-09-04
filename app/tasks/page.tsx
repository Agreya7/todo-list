'use client';

import React, { useEffect, useMemo, useState } from 'react';

type Task = {
  id: string;
  title: string;
  notes?: string;
  completed: boolean;
  createdAt: number;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
};

const STORAGE_KEY = 'todospark.tasks.v1';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [sort, setSort] = useState<'created' | 'priority' | 'due'>('created');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Task[];
        setTasks(parsed);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    let result = tasks.filter((t) =>
      !text || t.title.toLowerCase().includes(text) || (t.notes || '').toLowerCase().includes(text)
    );
    if (filter === 'active') result = result.filter((t) => !t.completed);
    if (filter === 'completed') result = result.filter((t) => t.completed);

    const priorityOrder: Record<Task['priority'], number> = { high: 0, medium: 1, low: 2 };
    result = [...result].sort((a, b) => {
      if (sort === 'created') return b.createdAt - a.createdAt;
      if (sort === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority];
      const aDue = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      const bDue = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      return aDue - bDue;
    });

    return result;
  }, [tasks, query, filter, sort]);

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      notes: '',
      completed: false,
      createdAt: Date.now(),
      dueDate: undefined,
      priority: 'medium',
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function updateTask(id: string, patch: Partial<Task>) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.container}>
          <a href="/" style={styles.link}>&larr; Back</a>
          <h1 style={styles.title}>Your Tasks</h1>
        </div>
      </header>

      <section style={styles.section}>
        <div style={{ ...styles.container, maxWidth: 900 }}>
          <AddTask onAdd={addTask} />

          <div style={styles.toolbar}>
            <input
              placeholder="Search tasks..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ ...styles.input, maxWidth: 300 }}
            />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <select value={filter} onChange={(e) => setFilter(e.target.value as any)} style={styles.select}>
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as any)} style={styles.select}>
                <option value="created">Newest</option>
                <option value="priority">Priority</option>
                <option value="due">Due date</option>
              </select>
            </div>
          </div>

          <ul style={styles.list}>
            {filtered.map((t) => (
              <li key={t.id} style={styles.item}>
                <div style={styles.itemMain}>
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={(e) => updateTask(t.id, { completed: e.target.checked })}
                    style={{ width: 18, height: 18 }}
                  />
                  <input
                    value={t.title}
                    onChange={(e) => updateTask(t.id, { title: e.target.value })}
                    style={{ ...styles.itemTitle, textDecoration: t.completed ? 'line-through' : 'none' }}
                  />
                </div>
                <div style={styles.itemMeta}>
                  <select
                    value={t.priority}
                    onChange={(e) => updateTask(t.id, { priority: e.target.value as Task['priority'] })}
                    style={styles.select}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <input
                    type="date"
                    value={t.dueDate || ''}
                    onChange={(e) => updateTask(t.id, { dueDate: e.target.value || undefined })}
                    style={styles.input}
                  />
                  <button onClick={() => deleteTask(t.id)} style={{ ...styles.button, ...styles.destructive }}>Delete</button>
                </div>
                <textarea
                  placeholder="Notes..."
                  value={t.notes || ''}
                  onChange={(e) => updateTask(t.id, { notes: e.target.value })}
                  style={styles.notes}
                />
              </li>
            ))}
            {filtered.length === 0 && (
              <li style={{ textAlign: 'center', opacity: 0.8, padding: 24 }}>No tasks found.</li>
            )}
          </ul>
        </div>
      </section>
    </main>
  );
}

function AddTask({ onAdd }: { onAdd: (title: string) => void }) {
  const [title, setTitle] = useState('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle('');
      }}
      style={styles.addForm}
    >
      <input
        placeholder="Add a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ ...styles.input, flex: 1 }}
      />
      <button type="submit" style={{ ...styles.button, ...styles.primary }}>Add</button>
    </form>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #111827 100%)',
    color: 'white',
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial',
  },
  container: {
    width: '100%',
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 20px',
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backdropFilter: 'blur(10px)',
    background: 'rgba(15, 23, 42, 0.6)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  title: {
    padding: '14px 0',
    fontWeight: 800,
    letterSpacing: 0.2,
  },
  link: {
    color: 'white',
    opacity: 0.9,
    textDecoration: 'none',
  },
  section: {
    padding: '48px 0 72px',
  },
  addForm: {
    display: 'flex',
    gap: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'center',
    flexWrap: 'wrap',
    margin: '14px 0 22px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  item: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 14,
  },
  itemMain: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  itemTitle: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    color: 'white',
    outline: 'none',
    fontSize: 16,
  },
  itemMeta: {
    display: 'flex',
    gap: 8,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  notes: {
    width: '100%',
    marginTop: 10,
    background: 'rgba(17,24,39,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: 'white',
    borderRadius: 10,
    padding: 10,
    outline: 'none',
    resize: 'vertical',
  },
  input: {
    background: 'rgba(17,24,39,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: 'white',
    borderRadius: 10,
    padding: '10px 12px',
    outline: 'none',
  },
  select: {
    background: 'rgba(17,24,39,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: 'white',
    borderRadius: 10,
    padding: '10px 12px',
    outline: 'none',
  },
  button: {
    display: 'inline-block',
    padding: '10px 12px',
    borderRadius: 10,
    textDecoration: 'none',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.04)',
    cursor: 'pointer',
  },
  primary: {
    background: 'linear-gradient(90deg, #22d3ee, #a855f7)',
    border: 'none',
    fontWeight: 700,
  },
  destructive: {
    borderColor: 'rgba(239,68,68,0.4)',
    background: 'rgba(239,68,68,0.15)',
  },
};
