import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, CheckCircle2, Circle, Calculator, X, Clock, AlertCircle,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';

export function PlannerPage() {
  const { state, toggleTask, addTask } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState(25);

  if (!state) return null;

  const { tasks, exams } = state;
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const handleAdd = async () => {
    if (!newTitle.trim()) return;
    await addTask({
      title: newTitle,
      subject: 'מתמטיקה',
      duration: newDuration,
      dueDate: exams[0]?.date || '2026-07-06',
      priority: 'medium',
    });
    setNewTitle('');
    setShowAdd(false);
  };

  return (
    <div className="page planner-page">
      <header className="page-header">
        <div>
          <h1>תכנון לימודים</h1>
          <p className="subtitle">פרק את החומר למשימות קטנות וברורות</p>
        </div>
      </header>

      <Card className="planner-summary" glow delay={0.05}>
        <div className="planner-exam-info">
          <div className="exam-icon-sm">
            <Calculator size={20} />
          </div>
          <div>
            <p className="exam-label">מבחן במתמטיקה</p>
            <p className="exam-date">עוד 2 ימים · 5 משימות</p>
          </div>
        </div>
        <div className="planner-progress-bar">
          <div className="planner-progress-track">
            <motion.div
              className="planner-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
          <span>{completed}/{total} הושלמו ({progress}%)</span>
        </div>
      </Card>

      <div className="section-header">
        <h2>משימות למבחן</h2>
        <Button size="sm" onClick={() => setShowAdd(true)}>
          <Plus size={16} />
          הוסף
        </Button>
      </div>

      <div className="planner-tasks">
        {tasks.map((task, i) => (
          <Card key={task.id} className={`planner-task ${task.completed ? 'done' : ''}`} delay={0.1 + i * 0.04}>
            <button type="button" className="task-check" onClick={() => toggleTask(task.id)}>
              {task.completed ? (
                <CheckCircle2 size={24} className="check-done" />
              ) : (
                <Circle size={24} className="check-open" />
              )}
            </button>
            <div className="planner-task-body">
              <h3>{task.title}</h3>
              <div className="planner-task-meta">
                <span><Clock size={12} /> {task.duration} דק׳</span>
                <span className={`priority-tag ${task.priority}`}>
                  {task.priority === 'high' ? 'דחוף' : task.priority === 'medium' ? 'בינוני' : 'נמוך'}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="udl-hint" delay={0.4}>
        <AlertCircle size={18} />
        <p>
          <strong>עיצוב אוניברסלי:</strong> משימות קצרות, אייקונים ברורים וצבעים רגועים —
          עוזרים לכל לומד לנהל את הזמן בעצמו.
        </p>
      </Card>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAdd(false)}
          >
            <motion.div
              className="modal"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>משימה חדשה</h3>
                <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                  <X size={20} />
                </button>
              </div>
              <input
                className="modal-input"
                placeholder="שם המשימה..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <label className="modal-label">
                משך (דקות)
                <input
                  type="number"
                  className="modal-input"
                  value={newDuration}
                  onChange={(e) => setNewDuration(Number(e.target.value))}
                  min={5}
                  max={90}
                />
              </label>
              <Button fullWidth onClick={handleAdd}>הוסף משימה</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
