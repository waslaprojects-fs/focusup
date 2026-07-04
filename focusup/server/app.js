import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SEED_PATH = path.join(__dirname, 'data', 'seed.json');
const DB_PATH = path.join(__dirname, 'data', 'db.json');

const app = express();

app.use(cors());
app.use(express.json());

function readDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function generateFeedback(db) {
  const pending = db.tasks.filter((t) => !t.completed);
  if (pending.length === 0) {
    return 'כל הכבוד! סיימת את כל המשימות למבחן. מומלץ לעבור על סיכום נוסחאות ולנוח לפני המבחן.';
  }
  const next = pending[0];
  return `${db.user.name || 'יחיא'}, סיימת סשן מצוין! ההמלצה שלנו: המשך ל"${next.title}". עוד ${pending.length} משימות עד שאתה מוכן למבחן.`;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/state', (_req, res) => {
  res.json(readDb());
});

app.put('/api/user', (req, res) => {
  const db = readDb();
  db.user = { ...db.user, ...req.body };
  writeDb(db);
  res.json(db.user);
});

app.post('/api/onboard', (req, res) => {
  const db = readDb();
  const { name, grade, studentType } = req.body;
  db.user = {
    ...db.user,
    name: name || 'יחיא',
    grade: grade || 'י״א',
    studentType: studentType || 'high-school',
    onboarded: true,
  };
  writeDb(db);
  res.json(db);
});

app.get('/api/tasks', (_req, res) => {
  res.json(readDb().tasks);
});

app.post('/api/tasks', (req, res) => {
  const db = readDb();
  const task = {
    id: `task-${Date.now()}`,
    completed: false,
    priority: 'medium',
    ...req.body,
  };
  db.tasks.push(task);
  writeDb(db);
  res.json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const db = readDb();
  const idx = db.tasks.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  db.tasks[idx] = { ...db.tasks[idx], ...req.body };
  if (req.body.completed) {
    const challenge = db.dailyChallenges.find((c) => c.id === 'c2');
    if (challenge && challenge.progress < challenge.target) {
      challenge.progress = Math.min(challenge.target, challenge.progress + 1);
    }
  }
  writeDb(db);
  res.json(db.tasks[idx]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const db = readDb();
  db.tasks = db.tasks.filter((t) => t.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.post('/api/sessions/complete', (req, res) => {
  const db = readDb();
  const { taskId, durationMinutes } = req.body;
  const minutes = durationMinutes || 25;

  const session = {
    id: `session-${Date.now()}`,
    taskId,
    durationMinutes: minutes,
    completedAt: new Date().toISOString(),
  };
  db.sessions.push(session);

  db.user.studyTimeToday += minutes;
  db.user.points += 50;
  db.user.focusScore = Math.min(100, db.user.focusScore + 2);

  const today = new Date().getDay();
  const dayIndex = today === 0 ? 6 : today - 1;
  if (db.weeklyProgress[dayIndex]) {
    db.weeklyProgress[dayIndex].minutes += minutes;
  }

  const mathSubject = db.subjectDistribution.find((s) => s.subject === 'מתמטיקה');
  if (mathSubject) mathSubject.percent = Math.min(100, mathSubject.percent + 1);

  const focusChallenge = db.dailyChallenges.find((c) => c.id === 'c1');
  if (focusChallenge) focusChallenge.progress = 1;

  const timeChallenge = db.dailyChallenges.find((c) => c.id === 'c3');
  if (timeChallenge) {
    timeChallenge.progress = Math.min(timeChallenge.target, timeChallenge.progress + minutes);
  }

  if (taskId) {
    const task = db.tasks.find((t) => t.id === taskId);
    if (task) task.completed = true;
  }

  db.aiFeedback = generateFeedback(db);
  writeDb(db);
  res.json({ session, user: db.user, aiFeedback: db.aiFeedback });
});

app.post('/api/reset', (_req, res) => {
  const seed = JSON.parse(fs.readFileSync(SEED_PATH, 'utf-8'));
  writeDb(seed);
  res.json(seed);
});

export default app;
