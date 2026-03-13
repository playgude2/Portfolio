import { socialLinks } from '@/lib/data';
import { VscGithubAlt, VscMail, VscAccount, VscBriefcase } from 'react-icons/vsc';

export default function ContactPage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '600px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {'/* contact.md */'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
        Get In <span style={{ color: 'var(--accent-color)' }}>Touch</span>
      </h1>

      <p style={{ lineHeight: 1.8, opacity: 0.85, marginBottom: '2rem', fontSize: '0.95rem' }}>
        I&apos;m always open to new opportunities, collaborations, and interesting projects.
        Feel free to reach out!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
        {[
          { Icon: VscGithubAlt, label: 'GitHub', value: 'github.com/playgude2', href: socialLinks.github },
          { Icon: VscBriefcase, label: 'LinkedIn', value: 'linkedin.com/in/pranav-laygude', href: socialLinks.linkedin },
          { Icon: VscMail, label: 'Email', value: socialLinks.email, href: `mailto:${socialLinks.email}` },
          { Icon: VscAccount, label: 'Location', value: socialLinks.location, href: null },
        ].map(({ Icon, label, value, href }) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '6px',
              padding: '0.9rem 1.25rem',
            }}
          >
            <Icon size={20} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '0.75rem', opacity: 0.5, marginBottom: '0.15rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {label}
              </div>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-color)', fontSize: '0.9rem', textDecoration: 'none' }}
                >
                  {value}
                </a>
              ) : (
                <span style={{ fontSize: '0.9rem' }}>{value}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '1.25rem',
          background: 'var(--article-bg)',
          border: '1px solid var(--explorer-border)',
          borderRadius: '6px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.82rem',
          lineHeight: 1.8,
          opacity: 0.7,
        }}
      >
        <div><span style={{ color: 'var(--accent-color)' }}>const</span> contact = {'{'}</div>
        <div>&nbsp;&nbsp;phone: <span style={{ color: '#98c379' }}>&quot;{socialLinks.phone}&quot;</span>,</div>
        <div>&nbsp;&nbsp;location: <span style={{ color: '#98c379' }}>&quot;{socialLinks.location}&quot;</span>,</div>
        <div>&nbsp;&nbsp;available: <span style={{ color: '#d19a66' }}>true</span>,</div>
        <div>{'}'}</div>
      </div>
    </div>
  );
}
