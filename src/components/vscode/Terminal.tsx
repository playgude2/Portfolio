'use client';

import { useState, useRef, useEffect } from 'react';
import { VscChromeClose, VscTerminal } from 'react-icons/vsc';
import styles from '@/styles/Terminal.module.css';

interface TerminalProps {
  onToggle: () => void;
}

interface TerminalLine {
  content: string;
  type: 'input' | 'output' | 'error';
}

const Terminal = ({ onToggle }: TerminalProps) => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { content: 'Welcome to Pranav Laygude Terminal. Type "help" for commands.', type: 'output' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const processCommand = (command: string): TerminalLine[] => {
    const cmd = command.trim().toLowerCase();

    if (cmd === 'help') {
      return [
        { content: 'Available commands:', type: 'output' },
        { content: 'about              Show info about me', type: 'output' },
        { content: 'skills             List my tech stack', type: 'output' },
        { content: 'experience         Show work experience', type: 'output' },
        { content: 'projects           List projects', type: 'output' },
        { content: 'contact            Show contact info', type: 'output' },
        { content: 'theme <name>       Change VSCode theme', type: 'output' },
        { content: 'themes             List available themes', type: 'output' },
        { content: 'clear              Clear terminal', type: 'output' },
        { content: 'whoami             Current user', type: 'output' },
        { content: 'date               Current date/time', type: 'output' },
        { content: 'ls                 List portfolio files', type: 'output' },
      ];
    } else if (cmd === 'about') {
      return [
        { content: "Hi! I'm Pranav Laygude, a Full-Stack & Backend Developer from Pune, India.", type: 'output' },
        { content: '4+ years building AI-driven, scalable systems with Node.js, React, NestJS.', type: 'output' },
        { content: 'MSc Software Engineering from Cardiff University, UK.', type: 'output' },
      ];
    } else if (cmd === 'skills') {
      return [
        { content: 'Languages:   TypeScript, JavaScript, Python', type: 'output' },
        { content: 'Backend:     Node.js, NestJS, Express.js, FastAPI', type: 'output' },
        { content: 'Frontend:    React.js, Next.js, HTML5, CSS3', type: 'output' },
        { content: 'AI/LLM:      Claude, ChatGPT, Gemini, RAG Pipelines', type: 'output' },
        { content: 'Databases:   PostgreSQL, MongoDB, MySQL, Redis', type: 'output' },
        { content: 'DevOps:      Docker, AWS, GCP, GitHub Actions', type: 'output' },
        { content: 'Blockchain:  Hyperledger Indy, Ethereum, IPFS', type: 'output' },
      ];
    } else if (cmd === 'experience') {
      return [
        { content: '▶ Senior Backend Developer @ IDS  (Present)', type: 'output' },
        { content: '▶ Full-Stack Developer @ Freelance  (Sept 2025–Present)', type: 'output' },
        { content: '▶ Backend Developer @ Soulverse  (Jun–Aug 2025)', type: 'output' },
        { content: '▶ Full-Stack Developer @ Freelance  (Jan 2024–May 2025)', type: 'output' },
        { content: '▶ Software Engineer @ AyanWorks  (Sept 2021–Aug 2023)', type: 'output' },
      ];
    } else if (cmd === 'projects') {
      return [
        { content: '1. WiseInterview — AI Interview Platform (Open Source)', type: 'output' },
        { content: '2. AI Stock — AI-Powered Stock Intelligence', type: 'output' },
        { content: '3. Stock Sentinel — Intraday Stock Alert System', type: 'output' },
        { content: '4. KidsConnect — Legal Data Management Desktop App', type: 'output' },
        { content: '5. SME Finance Copilot — AI Finance Intelligence', type: 'output' },
      ];
    } else if (cmd === 'contact') {
      return [
        { content: 'Email:    123pranavlaygude@gmail.com', type: 'output' },
        { content: 'GitHub:   github.com/playgude2', type: 'output' },
        { content: 'LinkedIn: linkedin.com/in/pranav-laygude-99bb24291/', type: 'output' },
        { content: 'Phone:    +91 9730526660', type: 'output' },
        { content: 'Location: Pune, India', type: 'output' },
      ];
    } else if (cmd.startsWith('theme ')) {
      const themeName = cmd.slice(6).trim();
      const themes = ['github-dark', 'dracula', 'ayu-dark', 'ayu-mirage', 'nord', 'night-owl'];
      if (themes.includes(themeName)) {
        document.documentElement.setAttribute('data-theme', themeName);
        localStorage.setItem('theme', themeName);
        return [{ content: `Theme changed to "${themeName}"`, type: 'output' }];
      } else {
        return [{ content: `Theme "${themeName}" not found. Run "themes" to see options.`, type: 'error' }];
      }
    } else if (cmd === 'themes') {
      return [
        { content: 'Available themes:', type: 'output' },
        { content: 'github-dark  dracula  ayu-dark  ayu-mirage  nord  night-owl', type: 'output' },
      ];
    } else if (cmd === 'clear') {
      setLines([]);
      return [];
    } else if (cmd === 'date') {
      return [{ content: new Date().toString(), type: 'output' }];
    } else if (cmd === 'whoami') {
      return [{ content: 'pranav', type: 'output' }];
    } else if (cmd === 'ls') {
      return [
        { content: 'home.tsx     about.html     experience.css', type: 'output' },
        { content: 'skills.js    projects.json  contact.md', type: 'output' },
      ];
    } else if (cmd === 'pwd') {
      return [{ content: '/home/pranav/portfolio', type: 'output' }];
    } else if (cmd.startsWith('echo ')) {
      return [{ content: cmd.slice(5), type: 'output' }];
    } else if (cmd === '') {
      return [];
    } else {
      return [{ content: `Command "${command}" not found. Type "help" for available commands.`, type: 'error' }];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const inputLine: TerminalLine = { content: input, type: 'input' };
    const output = processCommand(input);

    if (input.trim().toLowerCase() === 'clear') {
      setLines([]);
    } else {
      setLines((prev) => [...prev, inputLine, ...output]);
    }

    setHistory((prev) => [...prev, input]);
    setHistoryIndex(-1);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIndex = historyIndex + 1;
      if (newIndex < history.length) {
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIndex = historyIndex - 1;
      if (newIndex >= 0) {
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className={styles.terminal}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <VscTerminal />
          <span>TERMINAL</span>
        </div>
        <div className={styles.headerRight}>
          <VscChromeClose onClick={onToggle} className={styles.closeButton} />
        </div>
      </div>
      <div className={styles.body} ref={bodyRef}>
        {lines.map((line, index) => (
          <div
            key={index}
            className={`${styles.line} ${
              line.type === 'input'
                ? styles.inputLine
                : line.type === 'error'
                ? styles.error
                : styles.output
            }`}
          >
            {line.type === 'input' && <span className={styles.prompt}>$ </span>}
            {line.content}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <span className={styles.prompt}>$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command..."
          className={styles.input}
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
};

export default Terminal;
