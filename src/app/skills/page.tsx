import { skillGroups } from '@/lib/data';

export default function SkillsPage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '900px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {'// skills.js'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>
        Tech <span style={{ color: 'var(--accent-color)' }}>Stack</span>
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        {skillGroups.map((group) => (
          <div
            key={group.category}
            style={{
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '6px',
              padding: '1.25rem',
            }}
          >
            <h3
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--accent-color)',
                marginBottom: '0.85rem',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {`// ${group.category}`}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: '0.25rem 0.6rem',
                    background: 'var(--explorer-hover-bg)',
                    border: '1px solid var(--explorer-border)',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: 'default',
                    transition: 'border-color 0.2s',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
