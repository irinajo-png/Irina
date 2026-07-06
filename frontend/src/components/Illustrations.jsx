import { theme } from '../theme.js';

export function ThreadSpool() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="30" r="8" stroke={theme.colors.primary} strokeWidth="2"/>
      <circle cx="50" cy="30" r="12" fill="none" stroke={theme.colors.secondary} strokeWidth="1.5" opacity="0.6"/>
      <rect x="40" y="35" width="20" height="12" rx="2" fill={theme.colors.primary} opacity="0.8"/>
      <path d="M 35 50 Q 50 55 65 50" stroke={theme.colors.secondary} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M 38 58 Q 50 62 62 58" stroke={theme.colors.accent} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>
      <path d="M 42 66 Q 50 68 58 66" stroke={theme.colors.primary} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6"/>
    </svg>
  );
}

export function NeedleThread() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="10" x2="50" y2="85" stroke={theme.colors.dark} strokeWidth="2"/>
      <circle cx="50" cy="15" r="3" fill={theme.colors.primary}/>
      <ellipse cx="50" cy="85" rx="4" ry="6" fill={theme.colors.primary}/>
      <path d="M 30 40 Q 50 50 70 40" stroke={theme.colors.secondary} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M 35 55 Q 50 62 65 55" stroke={theme.colors.accent} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>
    </svg>
  );
}

export function Scissors() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="25" cy="30" r="8" stroke={theme.colors.primary} strokeWidth="2"/>
      <circle cx="75" cy="30" r="8" stroke={theme.colors.primary} strokeWidth="2"/>
      <path d="M 25 38 L 50 70 L 75 38" stroke={theme.colors.secondary} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="32" y1="35" x2="68" y2="35" stroke={theme.colors.accent} strokeWidth="1.5" opacity="0.6"/>
    </svg>
  );
}

export function Needle() {
  return (
    <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50 15 L 52 45 Q 52 50 50 52 Q 48 50 48 45 Z" fill={theme.colors.primary}/>
      <circle cx="50" cy="12" r="2" fill={theme.colors.primary}/>
      <line x1="50" y1="52" x2="50" y2="85" stroke={theme.colors.primary} strokeWidth="1.5"/>
    </svg>
  );
}

export function Fabric() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="20" width="70" height="60" rx="4" fill={theme.colors.primary} opacity="0.15" stroke={theme.colors.primary} strokeWidth="2"/>
      <line x1="25" y1="25" x2="75" y2="25" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
      <line x1="25" y1="35" x2="75" y2="35" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
      <line x1="25" y1="45" x2="75" y2="45" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
      <line x1="25" y1="55" x2="75" y2="55" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
      <line x1="25" y1="65" x2="75" y2="65" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
      <line x1="25" y1="75" x2="75" y2="75" stroke={theme.colors.secondary} strokeWidth="1" opacity="0.6"/>
    </svg>
  );
}

export function Tape() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="30" width="60" height="40" rx="3" fill={theme.colors.accent} opacity="0.4" stroke={theme.colors.accent} strokeWidth="2"/>
      <circle cx="30" cy="42" r="2" fill={theme.colors.secondary} opacity="0.8"/>
      <circle cx="50" cy="42" r="2" fill={theme.colors.secondary} opacity="0.8"/>
      <circle cx="70" cy="42" r="2" fill={theme.colors.secondary} opacity="0.8"/>
      <circle cx="30" cy="58" r="2" fill={theme.colors.secondary} opacity="0.8"/>
      <circle cx="50" cy="58" r="2" fill={theme.colors.secondary} opacity="0.8"/>
      <circle cx="70" cy="58" r="2" fill={theme.colors.secondary} opacity="0.8"/>
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 100 100" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" fill={theme.colors.success} opacity="0.1" stroke={theme.colors.success} strokeWidth="2"/>
      <path d="M 35 50 L 45 60 L 65 40" stroke={theme.colors.success} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function EmptyState() {
  return (
    <svg viewBox="0 0 200 200" className="w-32 h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="80" fill={theme.colors.light} stroke={theme.colors.neutral} strokeWidth="2"/>
      <path d="M 70 90 Q 100 110 130 90" stroke={theme.colors.neutralMedium} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="85" cy="75" r="3" fill={theme.colors.neutralMedium}/>
      <circle cx="115" cy="75" r="3" fill={theme.colors.neutralMedium}/>
    </svg>
  );
}
