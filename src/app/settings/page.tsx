'use client';

import { useState, useEffect } from 'react';

const themes = [
  { name: 'GitHub Dark', theme: 'github-dark', description: 'GitHub\'s dark theme', accent: '#f9826c' },
  { name: 'Dracula', theme: 'dracula', description: 'The classic Dracula theme', accent: '#bd93f9' },
  { name: 'Ayu Dark', theme: 'ayu-dark', description: 'Ayu dark variant', accent: '#e2b86b' },
  { name: 'Ayu Mirage', theme: 'ayu-mirage', description: 'Ayu mirage variant', accent: '#e2b86b' },
  { name: 'Nord', theme: 'nord', description: 'Arctic, north-bluish color palette', accent: '#88c0d0' },
  { name: 'Night Owl', theme: 'night-owl', description: 'Night Owl by Sarah Drasner', accent: '#5f7e97' },
];

export default function SettingsPage() {
  const [currentTheme, setCurrentTheme] = useState('github-dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'github-dark';
    setCurrentTheme(saved);
  }, []);

  const handleThemeChange = (themeName: string) => {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('theme', themeName);
    setCurrentTheme(themeName);
  };

  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '650px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {'// settings'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        Color <span style={{ color: 'var(--accent-color)' }}>Theme</span>
      </h1>
      <p style={{ opacity: 0.6, marginBottom: '2rem', fontSize: '0.9rem' }}>
        Select your preferred VSCode color theme.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {themes.map((t) => (
          <div
            key={t.theme}
            onClick={() => handleThemeChange(t.theme)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.9rem 1.25rem',
              background: 'var(--article-bg)',
              border: `1px solid ${currentTheme === t.theme ? t.accent : 'var(--explorer-border)'}`,
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: t.accent,
                flexShrink: 0,
                boxShadow: currentTheme === t.theme ? `0 0 12px ${t.accent}66` : 'none',
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.name}</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{t.description}</div>
            </div>
            {currentTheme === t.theme && (
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: t.accent,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
