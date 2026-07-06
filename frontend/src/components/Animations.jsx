import { theme } from '../theme.js';

export function AnimatedButton({ children, className = '', ...props }) {
  return (
    <button
      className={`px-6 py-3 rounded-lg font-medium transition-all duration-${theme.transitions.base} transform hover:scale-105 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <div
      className={`animate-fade-in ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SlideInUp({ children, delay = 0, className = '' }) {
  return (
    <div
      className={`animate-slide-up ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function ScaleIn({ children, delay = 0, className = '' }) {
  return (
    <div
      className={`animate-scale-in ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
