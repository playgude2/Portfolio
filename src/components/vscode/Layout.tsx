'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Titlebar from '@/components/vscode/Titlebar';
import Sidebar from '@/components/vscode/Sidebar';
import Explorer from '@/components/vscode/Explorer';
import Tabsbar from '@/components/vscode/Tabsbar';
import Bottombar from '@/components/vscode/Bottombar';
import Terminal from '@/components/vscode/Terminal';
import CommandPalette from '@/components/vscode/CommandPalette';
import styles from '@/styles/Layout.module.css';

const VscodeLayout = ({ children }: { children: React.ReactNode }) => {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const pathname = usePathname();

  // Scroll editor back to top on route change
  useEffect(() => {
    const container = document.querySelector(`.${styles.container}`);
    if (container) container.scrollTop = 0;
  }, [pathname]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) return;

      const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      if (modifier && e.code === 'Backquote') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }

      if (modifier && e.shiftKey && e.code === 'KeyP') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={styles.layout}>
      <Titlebar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />
      <div className={styles.main}>
        <Sidebar />
        <Explorer />
        <div className={styles.editor}>
          <Tabsbar />
          <div className={styles.container}>{children}</div>
        </div>
      </div>
      {isTerminalOpen && (
        <Terminal onToggle={() => setIsTerminalOpen(false)} />
      )}
      {isCommandPaletteOpen && (
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      )}
      <Bottombar
        onTerminalToggle={() => setIsTerminalOpen((prev) => !prev)}
        isTerminalOpen={isTerminalOpen}
      />
    </div>
  );
};

export default VscodeLayout;
