import { motion } from 'framer-motion';
import {
  Flame, Target, Moon, Calculator, Trophy, Zap, Star, RotateCcw,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';

const iconMap: Record<string, typeof Flame> = {
  flame: Flame,
  target: Target,
  moon: Moon,
  calculator: Calculator,
  trophy: Trophy,
  zap: Zap,
};

export function AchievementsPage() {
  const { state, resetDemo } = useApp();
  if (!state) return null;

  const { user, badges, dailyChallenges } = state;
  const earnedCount = badges.filter((b) => b.earned).length;
  const xpForNext = 1500;
  const xpProgress = Math.round((user.points / xpForNext) * 100);

  return (
    <div className="page achievements-page">
      <header className="page-header">
        <div>
          <h1>הישגים</h1>
          <p className="subtitle">המשך ללמוד ותפתח תגים חדשים</p>
        </div>
      </header>

      <Card className="level-card" glow delay={0.05}>
        <div className="level-info">
          <div className="level-badge">
            <Star size={28} />
            <span>{user.level}</span>
          </div>
          <div>
            <p className="level-label">רמה {user.level}</p>
            <p className="level-points">{user.points.toLocaleString()} נקודות</p>
          </div>
        </div>
        <div className="xp-bar">
          <motion.div
            className="xp-fill"
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        <p className="xp-label">{xpForNext - user.points} נקודות לרמה {user.level + 1}</p>

        <div className="streak-row">
          <div className="streak-item">
            <Flame size={20} className="flame-icon" />
            <span>{user.streak} ימי רצף</span>
          </div>
          <div className="streak-item">
            <Trophy size={20} />
            <span>{earnedCount}/{badges.length} תגים</span>
          </div>
        </div>
      </Card>

      <section className="section">
        <h2>אתגרים יומיים</h2>
        <div className="challenges-list">
          {dailyChallenges.map((c, i) => {
            const pct = Math.round((c.progress / c.target) * 100);
            const done = c.progress >= c.target;
            return (
              <Card key={c.id} className={`challenge-card ${done ? 'done' : ''}`} delay={0.1 + i * 0.05}>
                <div className="challenge-info">
                  <h3>{c.title}</h3>
                  <span className="challenge-points">+{c.points} נק׳</span>
                </div>
                <div className="challenge-progress">
                  <div className="challenge-track">
                    <motion.div
                      className="challenge-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <span>{c.progress}/{c.target}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>תגים</h2>
        <div className="badges-grid">
          {badges.map((badge, i) => {
            const Icon = iconMap[badge.icon] || Star;
            return (
              <motion.div
                key={badge.id}
                className={`badge-item ${badge.earned ? 'earned' : 'locked'}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.06 }}
              >
                <div className="badge-icon-wrap">
                  <Icon size={28} />
                  {!badge.earned && <div className="badge-lock">🔒</div>}
                </div>
                <span className="badge-name">{badge.name}</span>
                <span className="badge-desc">{badge.description}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Card className="demo-reset-card" delay={0.5}>
        <p>מצב דמו — אפס את הנתונים לתחילת ההצגה</p>
        <Button variant="ghost" size="sm" onClick={resetDemo}>
          <RotateCcw size={16} />
          איפוס דמו
        </Button>
      </Card>
    </div>
  );
}
