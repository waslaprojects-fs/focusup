import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Flame, Target, Clock, ChevronLeft, Calculator, CheckCircle2, Circle,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressRing } from '../components/ProgressRing';
import { useApp } from '../context/AppContext';

export function HomePage() {
  const navigate = useNavigate();
  const { state, toggleTask } = useApp();
  if (!state) return null;

  const { user, exams, tasks } = state;
  const todayProgress = Math.min(100, Math.round((user.studyTimeToday / user.dailyGoalMinutes) * 100));
  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 4);
  const nextExam = exams[0];

  return (
    <div className="page home-page">
      <header className="page-header">
        <div>
          <p className="greeting">שלום, {user.name} 👋</p>
          <h1>כיתה {user.grade}</h1>
        </div>
        <div className="streak-badge">
          <Flame size={18} />
          <span>{user.streak}</span>
        </div>
      </header>

      <Card className="goal-card" glow delay={0.05}>
        <div className="goal-card-inner">
          <ProgressRing
            percent={todayProgress}
            size={100}
            label={`${todayProgress}%`}
            sublabel="יעד יומי"
            color="var(--accent)"
          />
          <div className="goal-details">
            <h3>יעד היום</h3>
            <p>
              <Clock size={14} />
              {user.studyTimeToday} / {user.dailyGoalMinutes} דקות
            </p>
            <Button size="sm" onClick={() => navigate('/focus')}>
              <Target size={16} />
              התחל סשן פוקוס
            </Button>
          </div>
        </div>
      </Card>

      {nextExam && (
        <Card className="exam-card" delay={0.1}>
          <div className="exam-card-header">
            <div className="exam-icon" style={{ background: `${nextExam.color}22` }}>
              <Calculator size={22} color={nextExam.color} />
            </div>
            <div>
              <p className="exam-label">מבחן קרוב</p>
              <h3>{nextExam.subject}</h3>
            </div>
            <div className="exam-countdown">
              <span className="countdown-num">{nextExam.daysLeft}</span>
              <span className="countdown-label">ימים</span>
            </div>
          </div>
          <Button variant="secondary" fullWidth onClick={() => navigate('/planner')}>
            בנה תוכנית למבחן
            <ChevronLeft size={16} />
          </Button>
        </Card>
      )}

      <section className="section">
        <div className="section-header">
          <h2>משימות היום</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/planner')}>
            הכל
            <ChevronLeft size={14} />
          </button>
        </div>
        <div className="task-list">
          {pendingTasks.map((task, i) => (
            <motion.div
              key={task.id}
              className={`task-item ${task.completed ? 'done' : ''}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
            >
              <button type="button" className="task-check" onClick={() => toggleTask(task.id)}>
                {task.completed ? (
                  <CheckCircle2 size={22} className="check-done" />
                ) : (
                  <Circle size={22} className="check-open" />
                )}
              </button>
              <div className="task-info">
                <span className="task-title">{task.title}</span>
                <span className="task-meta">{task.duration} דק׳ · {task.subject}</span>
              </div>
              <span className={`priority-dot ${task.priority}`} />
            </motion.div>
          ))}
        </div>
      </section>

      <Card className="weekly-mini" delay={0.3}>
        <h3>התקדמות השבוע</h3>
        <div className="mini-chart">
          {state.weeklyProgress.map((d) => (
            <div key={d.day} className="mini-bar-col">
              <div className="mini-bar-track">
                <motion.div
                  className="mini-bar-fill"
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.min(100, (d.minutes / d.goal) * 100)}%` }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                />
              </div>
              <span>{d.day}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
