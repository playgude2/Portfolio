'use client';

import Image from 'next/image';
import { useState } from 'react';
import { projects } from '@/lib/data';
import { VscGithubAlt, VscLinkExternal, VscChevronLeft, VscChevronRight } from 'react-icons/vsc';

const projectImagesMap: Record<string, string[]> = {
  'CodeStack — Multi-Tenant Coding Education Platform': [
    '/assests/codestack/01-landing.jpg',
    '/assests/codestack/02-student-dashboard.jpg',
    '/assests/codestack/03-progress-stats.jpg',
    '/assests/codestack/04-problem-workspace.jpg',
  ],
  'Slate Studio — AI Whiteboard Explainer Videos': [
    '/assests/slate/01-hero.jpg',
    '/assests/slate/02-how-it-works.jpg',
    '/assests/slate/03-demo-player.jpg',
    '/assests/slate/04-built-to-explain.jpg',
  ],
  'WiseInterview — AI Interview Platform': [
    '/assests/WiseInterview.jpeg',
    '/assests/wise interview.png',
    '/assests/wise interview demo.png',
    '/assests/wise-interview logo.png',
  ],
  'AI Stock — AI-Powered Stock Intelligence': [
    '/assests/stock-signals.png',
    '/assests/paper-trading.png',
    '/assests/trade-dialog.png',
  ],
  'SME Finance Copilot — AI Finance Intelligence': [
    '/assests/sfc.png',
    '/assests/sme.png',
  ],
  'Stock Sentinel — Intraday Stock Alert System': [
    '/assests/stock%20sentinel%20-%201.png',
    '/assests/Stock%20Sentinel%20-%203.png',
    '/assests/Stock%20Sentinel%20-%204.png',
  ],
  'KidsConnect — Legal Data Management Desktop App': [
    '/assests/kidsconnect.png',
  ],
  'SwapIt — Smart Matching Platform': [
    '/assests/swapit.jpeg',
  ],
  'MindMatch — AI Gaming Platform': [
    '/assests/landing-games.png',
    '/assests/pregame-character.png',
    '/assests/ingame-tictactoe.png',
  ],
  'StegoIdentity — Steganographic Identity System': [
    '/assests/stego/01-landing-hero.png',
    '/assests/stego/02-landing-cards.png',
    '/assests/stego/04-issue-avatar-chosen.png',
    '/assests/stego/05-issue-form-filled.png',
    '/assests/stego/06-issue-selfie-mode.png',
    '/assests/stego/07-scan-verified.png',
    '/assests/stego/08-verify-face-match.png',
  ],
  'VaultPass — Blockchain Certificate Platform': [
    '/assests/vaultpass/sign-in.png',
    '/assests/vaultpass/dashboard-issuer.png',
    '/assests/vaultpass/register-item.png',
    '/assests/vaultpass/items-grid.png',
    '/assests/vaultpass/qr-code-modal.png',
    '/assests/vaultpass/certificate-verified.png',
    '/assests/vaultpass/certificate-custody.png',
    '/assests/vaultpass/certificate-ownership.png',
    '/assests/vaultpass/blockchain-explorer.png',
    '/assests/vaultpass/blockchain-detail.png',
    '/assests/vaultpass/transfer-modal.png',
    '/assests/vaultpass/pending-transfers.png',
  ],
};

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const images = projectImagesMap[project.title] ?? [];
  const [current, setCurrent] = useState(0);

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrent((c) => (c - 1 + images.length) % images.length);
  };
  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrent((c) => (c + 1) % images.length);
  };

  return (
    <div
      style={{
        background: 'var(--article-bg)',
        border: '1px solid var(--explorer-border)',
        borderRadius: '6px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'border-color 0.2s',
      }}
    >
      {images.length > 0 && (
        <div style={{ position: 'relative', width: '100%', height: '160px', overflow: 'hidden', flexShrink: 0 }}>
          <Image
            src={images[current]}
            alt={`${project.title} screenshot ${current + 1}`}
            fill
            style={{ objectFit: 'cover' }}
          />

          {/* Featured badge */}
          {project.featured && (
            <span
              style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                fontSize: '0.68rem',
                padding: '0.15rem 0.5rem',
                background: 'var(--accent-color)',
                color: '#000',
                borderRadius: '4px',
                fontWeight: 700,
                zIndex: 2,
              }}
            >
              Featured
            </span>
          )}

          {/* Prev / Next arrows — only when multiple images */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                style={{
                  position: 'absolute',
                  left: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.55)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '26px',
                  height: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#fff',
                  zIndex: 2,
                  padding: 0,
                }}
                aria-label="Previous image"
              >
                <VscChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.55)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '26px',
                  height: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#fff',
                  zIndex: 2,
                  padding: 0,
                }}
                aria-label="Next image"
              >
                <VscChevronRight size={16} />
              </button>

              {/* Dot indicators */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: '4px',
                  zIndex: 2,
                }}
              >
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.preventDefault(); setCurrent(i); }}
                    style={{
                      width: i === current ? '16px' : '6px',
                      height: '6px',
                      borderRadius: '3px',
                      background: i === current ? 'var(--accent-color)' : 'rgba(255,255,255,0.5)',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'width 0.2s, background 0.2s',
                    }}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4, flex: 1 }}>
            {project.title}
          </h3>
          {project.featured && images.length === 0 && (
            <span
              style={{
                fontSize: '0.68rem',
                padding: '0.15rem 0.5rem',
                background: 'var(--accent-color)',
                color: '#000',
                borderRadius: '4px',
                fontWeight: 700,
                marginLeft: '0.5rem',
                whiteSpace: 'nowrap',
              }}
            >
              Featured
            </span>
          )}
        </div>

        <p style={{ fontSize: '0.83rem', opacity: 0.8, lineHeight: 1.6, flex: 1 }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                padding: '0.15rem 0.5rem',
                border: '1px solid var(--explorer-border)',
                borderRadius: '3px',
                fontSize: '0.7rem',
                fontFamily: "'JetBrains Mono', monospace",
                opacity: 0.8,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {(project.github || project.live) && (
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', paddingTop: '0.25rem' }}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'var(--accent-color)',
                  fontSize: '0.85rem',
                }}
              >
                <VscGithubAlt size={15} />
                Source
              </a>
            )}
            <a
              href={project.live ?? project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: project.live ? 'var(--accent-color)' : 'var(--text-color)',
                fontSize: '0.85rem',
                opacity: project.live ? 1 : 0.5,
              }}
            >
              <VscLinkExternal size={13} />
              {project.live ? 'Live Demo' : 'View'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '960px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem', fontFamily: "'JetBrains Mono', monospace" }}>
        {'// projects.json'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>
        My <span style={{ color: 'var(--accent-color)' }}>Projects</span>
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1rem',
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
