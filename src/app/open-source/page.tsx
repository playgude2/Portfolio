import { VscLinkExternal } from 'react-icons/vsc';
import { openSource } from '@/lib/data';

export default function OpenSourcePage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '750px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {'# open-source.md'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
        Open <span style={{ color: 'var(--accent-color)' }}>Source</span>
      </h1>

      <p style={{ lineHeight: 1.7, opacity: 0.85, marginBottom: '2rem', fontSize: '0.95rem' }}>
        I contribute to the open-source libraries behind digital identity wallets and verifiable credentials.
      </p>

      {openSource.map((item) => {
        const merged = item.status === 'Merged';
        return (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '6px',
              padding: '1.25rem',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '0.75rem',
              }}
            >
              <div style={{ flex: '1 1 300px', minWidth: 0, overflowWrap: 'anywhere' }}>
                <h2 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.15rem' }}>
                  {item.title}
                </h2>
                <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem' }}>{item.project}</p>
                <p style={{ opacity: 0.5, fontSize: '0.78rem' }}>{item.organisation}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.68rem',
                    padding: '0.15rem 0.5rem',
                    background: merged ? 'var(--accent-color)' : 'transparent',
                    border: `1px solid ${merged ? 'var(--accent-color)' : 'var(--text-color)'}`,
                    color: merged ? '#000' : 'var(--text-color)',
                    borderRadius: '4px',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.status}
                </span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    opacity: 0.6,
                    background: 'var(--explorer-hover-bg)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    fontFamily: "'JetBrains Mono', monospace",
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.date}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.88rem', opacity: 0.85, lineHeight: 1.7, marginBottom: '1rem' }}>
              {item.description}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.2rem 0.6rem',
                      background: 'transparent',
                      border: '1px solid var(--accent-color)',
                      color: 'var(--accent-color)',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-color)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                <VscLinkExternal size={13} />
                PR #{item.url.split('/').pop()}
              </span>
            </div>
          </a>
        );
      })}

      <p style={{ lineHeight: 1.7, opacity: 0.85, marginTop: '2rem', fontSize: '0.95rem' }}>
        Earlier, while at AyanWorks, I contributed to{' '}
        <a
          href="https://github.com/credebl/platform"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--accent-color)' }}
        >
          CREDEBL
        </a>
        , an open-source identity platform now under LF Decentralized Trust.
      </p>
    </div>
  );
}
