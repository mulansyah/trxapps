import type { ReactNode } from 'react';
import styles from './MainContent.module.css';

interface MainContentProps {
  children: ReactNode;
  className?: string;
}

export function MainContent({ children, className }: MainContentProps) {
  return (
    <main className={[styles.main, className].filter(Boolean).join(' ')}>
      {children}
    </main>
  );
}
