import { NavLink } from 'react-router-dom';
import { Home, CalendarDays, Target, BarChart3, Trophy } from 'lucide-react';

const links = [
  { to: '/home', icon: Home, label: 'בית' },
  { to: '/planner', icon: CalendarDays, label: 'תכנון' },
  { to: '/focus', icon: Target, label: 'פוקוס' },
  { to: '/progress', icon: BarChart3, label: 'התקדמות' },
  { to: '/achievements', icon: Trophy, label: 'הישגים' },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon-wrap">
              <Icon size={20} strokeWidth={2} />
            </span>
            <span className="nav-label">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
