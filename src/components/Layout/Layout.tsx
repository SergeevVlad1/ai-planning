import React, { useEffect } from 'react';
import styles from './Layout.module.scss';
import clsx from 'clsx';
import { useThemeStore } from '../../features/theme/store/themeStore';
import { Moon, Sun } from 'lucide-react';
import { AiChat } from '../AiChat/AiChat';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'dashboard' | 'tasks' | 'stats';
  onTabChange: (tab: 'dashboard' | 'tasks' | 'stats') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>ProdAI</h1>
        <div className={styles.controls}>
          <button className={styles.themeToggle} onClick={toggleTheme} title="Toggle Theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>
      
      <nav className={styles.nav}>
        <button 
          className={clsx({ [styles.active]: activeTab === 'dashboard' })}
          onClick={() => onTabChange('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={clsx({ [styles.active]: activeTab === 'tasks' })}
          onClick={() => onTabChange('tasks')}
        >
          Tasks
        </button>
        <button 
          className={clsx({ [styles.active]: activeTab === 'stats' })}
          onClick={() => onTabChange('stats')}
        >
          Stats
        </button>
      </nav>

      <main className={styles.content}>
        {children}
      </main>

      <div className={styles.chatSection}>
        <AiChat />
      </div>
    </div>
  );
};
