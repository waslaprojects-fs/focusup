import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, ArrowLeft, User } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';

const studentTypes = [
  {
    id: 'high-school',
    label: 'תלמיד/ת תיכון',
    desc: 'תכנון למבחנים, בגרויות ושגרת לימודים',
    icon: GraduationCap,
    color: '#6366f1',
  },
  {
    id: 'middle-school',
    label: 'תלמיד/ת חטיבה',
    desc: 'משימות יומיות ולימוד מובנה',
    icon: BookOpen,
    color: '#22d3ee',
  },
];

const grades = ['ז׳', 'ח׳', 'ט׳', 'י׳', 'י״א', 'י״ב'];

export function OnboardingPage() {
  const navigate = useNavigate();
  const { onboard } = useApp();
  const [step, setStep] = useState(0);
  const [studentType, setStudentType] = useState('high-school');
  const [grade, setGrade] = useState('י״א');
  const [name, setName] = useState('יחיא');
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    setLoading(true);
    await onboard(name, grade, studentType);
    navigate('/home');
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-bg" />

      <div className="onboarding-container">
        <div className="onboarding-progress">
          {[0, 1, 2].map((s) => (
            <div key={s} className={`progress-dot ${step >= s ? 'active' : ''}`} />
          ))}
        </div>

        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
          >
            <h2>מי את/ה?</h2>
            <p className="step-desc">בחר/י את סוג הלומד שלך — נתאים את החוויה בהתאם</p>
            <div className="type-grid">
              {studentTypes.map((type) => (
                <Card
                  key={type.id}
                  className={`type-card ${studentType === type.id ? 'selected' : ''}`}
                  onClick={() => setStudentType(type.id)}
                  delay={0.1}
                >
                  <div className="type-icon" style={{ background: `${type.color}22`, color: type.color }}>
                    <type.icon size={28} />
                  </div>
                  <h3>{type.label}</h3>
                  <p>{type.desc}</p>
                  {studentType === type.id && <div className="selected-check">✓</div>}
                </Card>
              ))}
            </div>
            <Button fullWidth size="lg" onClick={() => setStep(1)}>
              המשך
              <ArrowLeft size={18} className="btn-arrow" />
            </Button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>באיזו כיתה?</h2>
            <p className="step-desc">נעזור לך לתכנן לפי לוח הלימודים שלך</p>
            <div className="grade-grid">
              {grades.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`grade-btn ${grade === g ? 'active' : ''}`}
                  onClick={() => setGrade(g)}
                >
                  {g}
                </button>
              ))}
            </div>
            <div className="step-actions">
              <Button variant="ghost" onClick={() => setStep(0)}>חזרה</Button>
              <Button size="lg" onClick={() => setStep(2)}>
                המשך
                <ArrowLeft size={18} className="btn-arrow" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>איך קוראים לך?</h2>
            <p className="step-desc">נשתמש בשם שלך כדי להתאים את החוויה</p>
            <div className="name-input-wrap">
              <User size={20} className="input-icon" />
              <input
                type="text"
                className="name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="השם שלך"
              />
            </div>

            <Card className="demo-preview" delay={0.2}>
              <p className="demo-label">תצוגה מקדימה</p>
              <p>
                שלום <strong>{name || '...'}</strong>! מבחן במתמטיקה בעוד{' '}
                <strong>2 ימים</strong> — בוא נבנה תוכנית.
              </p>
            </Card>

            <div className="step-actions">
              <Button variant="ghost" onClick={() => setStep(1)}>חזרה</Button>
              <Button size="lg" onClick={handleFinish} disabled={!name.trim() || loading}>
                {loading ? 'טוען...' : 'התחל ללמוד'}
                <ArrowLeft size={18} className="btn-arrow" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
