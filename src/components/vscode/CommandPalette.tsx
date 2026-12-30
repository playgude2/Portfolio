'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { VscFiles, VscAccount, VscCode, VscMail, VscGithubAlt, VscGitPullRequest, VscSettings } from 'react-icons/vsc';
import styles from '@/styles/CommandPalette.module.css';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const commands = [
  { label: 'Go to Home', path: '/', Icon: VscFiles },
  { label: 'Go to About', path: '/about', Icon: VscAccount },
  { label: 'Go to Experience', path: '/experience', Icon: VscCode },
  { label: 'Go to Open Source', path: '/open-source', Icon: VscGitPullRequest },
  { label: 'Go to Skills', path: '/skills', Icon: VscCode },
  { label: 'Go to Projects', path: '/projects', Icon: VscGithubAlt },
  { label: 'Go to Contact', path: '/contact', Icon: VscMail },
  { label: 'Go to Settings', path: '/settings', Icon: VscSettings },
];

const CommandPalette = ({ isOpen, onClose }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleSelect = (path: string) => {
    router.push(path);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      handleSelect(filtered[activeIndex].path);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.palette} onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
          onKeyDown={handleKeyDown}
          placeholder="> Type a command or page name..."
          className={styles.input}
        />
        <div className={styles.results}>
          {filtered.length === 0 ? (
            <div className={styles.noResults}>No commands found</div>
          ) : (
            filtered.map((cmd, i) => (
              <div
                key={cmd.path}
                className={`${styles.item} ${i === activeIndex ? styles.itemActive : ''}`}
                onClick={() => handleSelect(cmd.path)}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <cmd.Icon className={styles.itemIcon} />
                {cmd.label}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
