import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '1rem', fontFamily: "'JetBrains Mono', monospace" }}>
        {'// Welcome to my portfolio'}
      </p>

      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.2 }}>
        Hello, I&apos;m{' '}
        <span style={{ color: 'var(--accent-color)' }}>Pranav Laygude</span>
      </h1>

      <h2 style={{ fontSize: '1.4rem', fontWeight: 400, marginBottom: '1.5rem', opacity: 0.8 }}>
        Full-Stack &amp; Backend Developer
      </h2>

      <p style={{ maxWidth: '540px', lineHeight: 1.7, marginBottom: '2rem', opacity: 0.85, fontSize: '0.95rem' }}>
        Building AI-driven, scalable systems with{' '}
        <span style={{ color: 'var(--accent-color)' }}>4+ years</span> of expertise in Node.js,
        React, NestJS, and cutting-edge AI integrations. Based in{' '}
        <span style={{ color: 'var(--accent-color)' }}>Pune, India</span>.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        <Link
          href="/projects"
          style={{
            padding: '0.6rem 1.4rem',
            background: 'var(--accent-color)',
            color: '#000',
            borderRadius: '4px',
            fontWeight: 600,
            fontSize: '0.9rem',
            transition: 'opacity 0.2s',
          }}
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          style={{
            padding: '0.6rem 1.4rem',
            border: '1px solid var(--accent-color)',
            color: 'var(--accent-color)',
            borderRadius: '4px',
            fontWeight: 600,
            fontSize: '0.9rem',
            transition: 'opacity 0.2s',
          }}
        >
          Contact Me
        </Link>
        <a
          href="https://github.com/playgude2"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '0.6rem 1.4rem',
            border: '1px solid var(--explorer-border)',
            color: 'var(--text-color)',
            borderRadius: '4px',
            fontWeight: 600,
            fontSize: '0.9rem',
            transition: 'opacity 0.2s',
          }}
        >
          GitHub
        </a>
      </div>

      {/* Quick stats */}
      <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
        {[
          { value: '4+', label: 'Years Experience' },
          { value: '10+', label: 'Projects Shipped' },
          { value: '3', label: 'Countries Worked' },
        ].map((stat) => (
          <div key={stat.label}>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-color)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.15rem' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative code block */}
      <div
        style={{
          marginTop: '3rem',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.8rem',
          opacity: 0.4,
          lineHeight: 1.8,
        }}
      >
        <div><span style={{ color: 'var(--accent-color)' }}>const</span> dev = {'{'}</div>
        <div>&nbsp;&nbsp;name: <span style={{ color: '#98c379' }}>&quot;Pranav Laygude&quot;</span>,</div>
        <div>&nbsp;&nbsp;stack: [<span style={{ color: '#98c379' }}>&quot;Node.js&quot;</span>, <span style={{ color: '#98c379' }}>&quot;React&quot;</span>, <span style={{ color: '#98c379' }}>&quot;NestJS&quot;</span>],</div>
        <div>&nbsp;&nbsp;passion: <span style={{ color: '#98c379' }}>&quot;Building scalable systems&quot;</span>,</div>
        <div>&nbsp;&nbsp;ai: <span style={{ color: '#d19a66' }}>true</span>,</div>
        <div>{'}'}</div>
      </div>
    </div>
  );
}
