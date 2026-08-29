require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// --- Database setup ---
const db = new Database('bugs.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS bugs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    language TEXT,
    error_message TEXT,
    solution TEXT,
    date_logged TEXT NOT NULL
  )
`);

// --- Health check ---
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// --- CREATE: log a new bug ---
app.post('/bugs', (req, res) => {
  const { title, language, error_message, solution, date_logged } = req.body;

  if (!title || !date_logged) {
    return res.status(400).json({ error: 'title and date_logged are required' });
  }

  const stmt = db.prepare(`
    INSERT INTO bugs (title, language, error_message, solution, date_logged)
    VALUES (?, ?, ?, ?, ?)
  `);
  const info = stmt.run(title, language || '', error_message || '', solution || '', date_logged);

  const newBug = db.prepare('SELECT * FROM bugs WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(newBug);
});

// --- READ: get all bugs ---
app.get('/bugs', (req, res) => {
  const bugs = db.prepare('SELECT * FROM bugs ORDER BY date_logged DESC').all();
  res.json(bugs);
});

// --- UPDATE: edit a bug by id ---
app.put('/bugs/:id', (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM bugs WHERE id = ?').get(id);

  if (!existing) {
    return res.status(404).json({ error: 'Bug not found' });
  }

  const { title, language, error_message, solution, date_logged } = req.body;

  const stmt = db.prepare(`
    UPDATE bugs
    SET title = ?, language = ?, error_message = ?, solution = ?, date_logged = ?
    WHERE id = ?
  `);
  stmt.run(
    title ?? existing.title,
    language ?? existing.language,
    error_message ?? existing.error_message,
    solution ?? existing.solution,
    date_logged ?? existing.date_logged,
    id
  );

  const updated = db.prepare('SELECT * FROM bugs WHERE id = ?').get(id);
  res.json(updated);
});

// --- DELETE: remove a bug by id ---
app.delete('/bugs/:id', (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM bugs WHERE id = ?').get(id);

  if (!existing) {
    return res.status(404).json({ error: 'Bug not found' });
  }

  db.prepare('DELETE FROM bugs WHERE id = ?').run(id);
  res.json({ deleted: true, id: Number(id) });
});

app.listen(PORT, () => {
  console.log(`Bug tracker backend running on port ${PORT}`);
});
