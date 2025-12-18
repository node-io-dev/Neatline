'use client';

import { motion } from 'framer-motion';
import { MdLightMode, MdDarkMode } from 'react-icons/md';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  // Don't render on server or before hydration
  if (!mounted) {
    return (
      <div className="w-14 h-14 rounded-full bg-neutral-100 dark:bg-neutral-800" />
    );
  }

  const isDark = theme === 'light';

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
        isDark 
          ? 'bg-neutral-800 hover:bg-neutral-700' 
          : 'bg-neutral-100 hover:bg-neutral-200'
      }`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Sun Icon (Light Mode) */}
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 0 : 1,
          opacity: isDark ? 0 : 1,
          rotate: isDark ? -180 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute"
      >
        <MdLightMode className="w-6 h-6 text-primary-600" />
      </motion.div>

      {/* Moon Icon (Dark Mode) */}
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 1 : 0,
          opacity: isDark ? 1 : 0,
          rotate: isDark ? 0 : 180,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute"
      >
        <MdDarkMode className="w-6 h-6 text-primary-400" />
      </motion.div>
    </motion.button>
  );
}