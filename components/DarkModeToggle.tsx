'use client';

import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="fixed bottom-6 left-6 z-50 p-3 rounded-full glass-card transition-all duration-300 hover:scale-110 group"
      aria-label="Toggle dark mode"
    >
      {isDark ? (
        <FaSun className="text-yellow-500 text-xl group-hover:text-yellow-400 transition-colors" />
      ) : (
        <FaMoon className="text-purple-600 text-xl group-hover:text-purple-500 transition-colors" />
      )}
    </button>
  );
};

export default DarkModeToggle;
