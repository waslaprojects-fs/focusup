import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertTriangle, Sparkles, Target } from 'lucide-react';
import { Card } from '../components/Card';
import { ProgressRing } from '../components/ProgressRing';
import { useApp } from '../context/AppContext';

export function ProgressPage() {
  const { state } = useApp();
  if (!state) return null;

  const { user, weeklyProgress, subjectDistribution, weakSubjects, aiFeedback } = state;
  const maxMinutes = Math.max(...weeklyProgress.map((d) => d.minutes), 1);

  return (
    <div className="page progress-page">
      <header className="page-header">
        <div>
          <h1>התקדמות ואנליטיקה</h1>
          <p className="subtitle">הבן את דפוסי הלמידה שלך</p>
        </div>
      </header>

      <div className="stats-row">
        <Card className="stat-card" delay={0.05}>
          <ProgressRing
            percent={user.focusScore}
            size={80}
            stroke={6}
            label={`${user.focusScore}`}
            sublabel="ציון פוקוס"
            color="#22d3ee"
          />
        </Card>
        <Card className="stat-card" delay={0.1}>
          <div className="stat-content">
            <TrendingUp size={24} className="stat-icon accent" />
            <span className="stat-value">{user.studyTimeToday}</span>
            <span className="stat-label">דקות היום</span>
          </div>
        </Card>
        <Card className="stat-card" delay={0.15}>
          <div className="stat-content">
            <Target size={24} className="stat-icon primary" />
            <span className="stat-value">{user.streak}</span>
            <span className="stat-label">ימי רצף</span>
          </div>
        </Card>
      </div>

      <Card className="chart-card" delay={0.2}>
        <h3>התקדמות שבועית</h3>
        <div className="weekly-chart">
          {weeklyProgress.map((d, i) => (
            <div key={d.day} className="chart-col">
              <div className="chart-bars">
                <motion.div
                  className="chart-bar goal"
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.goal / maxMinutes) * 100}%` }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                />
                <motion.div
                  className="chart-bar actual"
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.minutes / maxMinutes) * 100}%` }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                />
              </div>
              <span className="chart-day">{d.day}</span>
            </div>
          ))}
        </div>
        <div className="chart-legend">
          <span><i className="legend-dot actual" /> בפועל</span>
          <span><i className="legend-dot goal" /> יעד</span>
        </div>
      </Card>

      <Card className="chart-card" delay={0.25}>
        <h3>התפלגות לפי מקצוע</h3>
        <div className="donut-section">
          <div className="donut">
            <svg viewBox="0 0 100 100" className="donut-svg">
              {subjectDistribution.map((s, i) => {
                const offset = subjectDistribution
                  .slice(0, i)
                  .reduce((sum, x) => sum + x.percent, 0);
                return (
                  <circle
                    key={s.subject}
                    className="donut-segment"
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={s.color}
                    strokeDasharray={`${s.percent * 2.51} ${251 - s.percent * 2.51}`}
                    strokeDashoffset={-offset * 2.51}
                  />
                );
              })}
            </svg>
            <div className="donut-center">
              <Brain size={24} />
            </div>
          </div>
          <div className="subject-legend">
            {subjectDistribution.map((s) => (
              <div key={s.subject} className="subject-row">
                <span className="subject-dot" style={{ background: s.color }} />
                <span>{s.subject}</span>
                <strong>{s.percent}%</strong>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="weak-card" delay={0.3}>
        <div className="weak-header">
          <AlertTriangle size={18} />
          <h3>נושאים לחיזוק</h3>
        </div>
        <div className="weak-tags">
          {weakSubjects.map((s) => (
            <span key={s} className="weak-tag">{s}</span>
          ))}
        </div>
      </Card>

      <Card className="ai-feedback-card large" delay={0.35} glow>
        <Sparkles size={22} />
        <div>
          <p className="ai-label">משוב AI אישי</p>
          <p className="ai-text">{aiFeedback}</p>
        </div>
      </Card>
    </div>
  );
}
