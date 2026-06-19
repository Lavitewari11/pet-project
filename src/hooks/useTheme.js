import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Dark / light theme toggle with localStorage persistence
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'light');

  const isDark = theme === 'dark';

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
    document.documentElement.setAttribute('data-theme', theme);
  }, [isDark, theme]);

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return { theme, isDark, toggleTheme, setTheme };
}
