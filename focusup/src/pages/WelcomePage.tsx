import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <motion.div
        className="welcome-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
        >
          <Logo size="lg" />
        </motion.div>

        <motion.div
          className="welcome-hero-text"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h1>למד חכם. התמקד. הצלח.</h1>
          <p>
            FocusUp עוזרת לך לתכנן למידה, לשבור משימות גדולות לקטנות,
            ולהישאר ממוקד/ת בלי הסחות.
          </p>
        </motion.div>

        <motion.div
          className="welcome-features"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {['תכנון חכם', 'סשני פוקוס', 'חסימת הסחות', 'מעקב והמלצות'].map((f, i) => (
            <span key={f} className="welcome-pill" style={{ animationDelay: `${i * 0.1}s` }}>
              <Sparkles size={14} />
              {f}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="welcome-cta"
        >
          <Button size="lg" fullWidth onClick={() => navigate('/onboarding')}>
            בואו נתחיל
            <ArrowLeft size={20} className="btn-arrow" />
          </Button>
          <p className="welcome-note">עיצוב אוניברסלי ללמידה — לכל לומד ולומדת</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
