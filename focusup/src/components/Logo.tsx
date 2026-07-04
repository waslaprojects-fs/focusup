import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizes = { sm: 36, md: 48, lg: 64 };

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const px = sizes[size];
  return (
    <div className="logo-wrap">
      <motion.div
        className="logo-icon"
        style={{ width: px, height: px }}
        whileHover={{ scale: 1.05, rotate: 3 }}
      >
        <Sparkles size={px * 0.5} strokeWidth={2.5} />
      </motion.div>
      {showText && (
        <div className="logo-text">
          <span className="logo-name">FocusUp</span>
          <span className="logo-tag">למידה חכמה, פוקוס אמיתי</span>
        </div>
      )}
    </div>
  );
}
