import Image from 'next/image';
import { experiences } from '@/lib/data';

const companyLogoMap: Record<string, string> = {
  'Information Data Systems (IDS)': '/assests/ids.jpeg',
  'Soulverse': '/assests/soulverse.jpeg',
  'AyanWorks Technology Solutions Pvt. Ltd': '/assests/ayanworks.jpeg',
  'Freelance': '/logos/freelance_logo.svg',
};

export default function ExperiencePage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '750px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {'/* experience.css */'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>
        Work <span style={{ color: 'var(--accent-color)' }}>Experience</span>
      </h1>

      <div style={{ position: 'relative' }}>
        {/* Timeline line */}
        <div
          style={{
            position: 'absolute',
            left: '11px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, var(--accent-color), var(--explorer-border))',
          }}
        />

        {experiences.map((exp, index) => {
          const logo = companyLogoMap[exp.company || 'Freelance'] || companyLogoMap['Freelance'];
          return (
          <div
            key={index}
            style={{
              position: 'relative',
              paddingLeft: '2.5rem',
              marginBottom: '2rem',
            }}
          >
            {/* Timeline dot */}
            <div
              style={{
                position: 'absolute',
                left: '4px',
                top: '8px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: 'var(--accent-color)',
                border: '3px solid var(--editor-bg)',
              }}
            />

            <div
              style={{
                background: 'var(--article-bg)',
                border: '1px solid var(--explorer-border)',
                borderRadius: '6px',
                padding: '1.25rem',
                transition: 'border-color 0.2s',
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
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                  <Image
                    src={logo}
                    alt={exp.company || 'Company'}
                    width={40}
                    height={40}
                    style={{ borderRadius: '6px', flexShrink: 0, marginTop: '2px' }}
                  />
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.15rem' }}>
                      {exp.role}
                    </h3>
                    <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem' }}>{exp.company}</p>
                    <p style={{ opacity: 0.5, fontSize: '0.78rem' }}>{exp.type}</p>
                  </div>
                </div>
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
                  {exp.duration}
                </span>
              </div>

              <ul style={{ paddingLeft: '1rem', marginBottom: '1rem', lineHeight: 1.7 }}>
                {exp.highlights.map((h, i) => (
                  <li key={i} style={{ fontSize: '0.88rem', opacity: 0.85, marginBottom: '0.25rem' }}>
                    {h}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {exp.tags.map((tag) => (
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
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
