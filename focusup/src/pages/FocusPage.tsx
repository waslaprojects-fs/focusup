import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, Square, Shield, Camera, MessageCircle, Music2, Video,
  Sparkles, CheckCircle,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';

const POMODORO_SECONDS = 25 * 60;

const appIcons: Record<string, typeof Camera> = {
  Instagram: Camera,
  TikTok: Music2,
  WhatsApp: MessageCircle,
  YouTube: Video,
  Snapchat: Sparkles,
};

export function FocusPage() {
  const navigate = useNavigate();
  const { state, completeSession } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_SECONDS);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState('');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentTask = state?.tasks.find((t) => !t.completed);

  const totalSeconds = currentTask ? currentTask.duration * 60 : POMODORO_SECONDS;
  const displayTotal = running || secondsLeft < POMODORO_SECONDS ? totalSeconds : (currentTask?.duration ?? 25) * 60;

  useEffect(() => {
    if (currentTask) {
      setSecondsLeft(currentTask.duration * 60);
    }
  }, [currentTask?.id]);

  useEffect(() => {
    if (running && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => s - 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0 && running && currentTask) {
      setRunning(false);
      completeSession(currentTask.id, currentTask.duration).then((fb) => {
        setFeedback(fb);
        setFinished(true);
      });
    }
  }, [secondsLeft, running, currentTask, completeSession]);

  const handleComplete = useCallback(async () => {
    if (!currentTask) return;
    const fb = await completeSession(currentTask.id, currentTask.duration);
    setFeedback(fb);
    setFinished(true);
  }, [currentTask, completeSession]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const progress = displayTotal ? ((displayTotal - secondsLeft) / displayTotal) * 100 : 0;

  if (!state) return null;

  return (
    <div className="page focus-page">
      <header className="page-header compact">
        <h1>סשן פוקוס</h1>
        <div className="focus-mode-badge">
          <Shield size={14} />
          מצב ריכוז
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div key="session" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {currentTask ? (
              <Card className="current-task-card" glow>
                <p className="task-subject">{currentTask.subject}</p>
                <h2>{currentTask.title}</h2>
                <p className="task-duration">{currentTask.duration} דקות פוקוס</p>
              </Card>
            ) : (
              <Card className="current-task-card">
                <h2>כל המשימות הושלמו! 🎉</h2>
                <Button onClick={() => navigate('/planner')}>חזור לתכנון</Button>
              </Card>
            )}

            <div className="timer-container">
              <div className="timer-ring-outer">
                <svg className="timer-svg" viewBox="0 0 200 200">
                  <circle className="timer-bg" cx="100" cy="100" r="90" />
                  <circle
                    className="timer-progress"
                    cx="100"
                    cy="100"
                    r="90"
                    style={{
                      strokeDasharray: 565.48,
                      strokeDashoffset: 565.48 - (progress / 100) * 565.48,
                    }}
                  />
                </svg>
                <div className="timer-display">
                  <span className="timer-time">{formatTime(secondsLeft)}</span>
                  <span className="timer-label">נשאר</span>
                </div>
              </div>

              <div className="timer-controls">
                {!running ? (
                  <Button size="lg" onClick={() => setRunning(true)} disabled={!currentTask}>
                    <Play size={22} />
                    התחל
                  </Button>
                ) : (
                  <Button size="lg" variant="secondary" onClick={() => setRunning(false)}>
                    <Pause size={22} />
                    השהה
                  </Button>
                )}
                <Button variant="ghost" onClick={handleComplete} disabled={!currentTask}>
                  <Square size={18} />
                  סיים מוקדם
                </Button>
              </div>
            </div>

            <Card className="blocked-apps-card" delay={0.2}>
              <div className="blocked-header">
                <Shield size={18} />
                <h3>אפליקציות חסומות</h3>
              </div>
              <div className="blocked-grid">
                {state.blockedApps.map((app) => {
                  const Icon = appIcons[app] || Sparkles;
                  return (
                    <div key={app} className="blocked-app">
                      <div className="blocked-app-icon">
                        <Icon size={20} />
                        <div className="blocked-strike" />
                      </div>
                      <span>{app}</span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            className="session-complete"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="complete-icon">
              <CheckCircle size={64} />
            </div>
            <h2>סשן הושלם!</h2>
            <p className="points-earned">+50 נקודות</p>
            <Card className="ai-feedback-card">
              <Sparkles size={20} />
              <div>
                <p className="ai-label">המלצה להמשך</p>
                <p>{feedback}</p>
              </div>
            </Card>
            <div className="complete-actions">
              <Button fullWidth onClick={() => { setFinished(false); setSecondsLeft(POMODORO_SECONDS); }}>
                סשן נוסף
              </Button>
              <Button variant="secondary" fullWidth onClick={() => navigate('/progress')}>
                צפה בהתקדמות
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
