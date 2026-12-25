import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      className="floating-btn theme-toggle-btn"
      onClick={onToggle}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span
        className="theme-icon-wrap"
        style={{
          transform: darkMode ? 'rotate(0deg) scale(1)' : 'rotate(-15deg) scale(1)',
        }}
      >
        {darkMode ? (
          <Sun size={20} strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <Moon size={20} strokeWidth={2.2} aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
