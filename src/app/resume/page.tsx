'use client';

import dynamic from 'next/dynamic';
import { VscCloudDownload } from 'react-icons/vsc';

const ResumePDFViewer = dynamic(() => import('@/components/ResumePDFViewer'), {
  ssr: false,
  loading: () => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem', opacity: 0.6 }}>
      Loading resume...
    </div>
  ),
});

export default function ResumePage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '900px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '0.9rem', fontFamily: "'JetBrains Mono', monospace" }}>
        {'// resume.pdf'}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>
          My <span style={{ color: 'var(--accent-color)' }}>Resume</span>
        </h1>
        <a
          href="/Pranav_Laygude_Resume.pdf"
          download="Pranav_Laygude_Resume.pdf"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1.1rem',
            background: 'var(--accent-color)',
            color: '#000',
            borderRadius: '5px',
            fontWeight: 700,
            fontSize: '0.88rem',
            textDecoration: 'none',
            fontFamily: "'JetBrains Mono', monospace",
            flexShrink: 0,
          }}
        >
          <VscCloudDownload size={17} />
          Download PDF
        </a>
      </div>

      <ResumePDFViewer />
    </div>
  );
}
