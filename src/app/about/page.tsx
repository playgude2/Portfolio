import Image from 'next/image';
import Link from 'next/link';
import { socialLinks } from '@/lib/data';

const eduList = [
  {
    degree: 'MSc Software Engineering',
    institution: 'Cardiff University, UK',
    year: '2023–2024',
    grade: 'Merit',
    logo: '/assests/cardiff_university.png',
  },
  {
    degree: 'BE Computer Engineering',
    institution: 'Pune University, India',
    year: '2018–2021',
    grade: 'Distinction',
    logo: '/assests/sppu.jpeg',
  },
];

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Source Sans Pro', sans-serif", color: 'var(--text-color)', maxWidth: '700px' }}>
      <p style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', fontSize: '0.9rem', fontFamily: "'JetBrains Mono', monospace" }}>
        {'/* about.html */'}
      </p>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        About <span style={{ color: 'var(--accent-color)' }}>Me</span>
      </h1>

      <div style={{ marginBottom: '2rem', lineHeight: 1.8, opacity: 0.9, fontSize: '0.95rem' }}>
        <p style={{ marginBottom: '1rem' }}>
          Hi! I&apos;m <strong style={{ color: 'var(--accent-color)' }}>Pranav Laygude</strong>, a
          backend engineer with 4+ years of experience, based in Pune, India. I build backend systems
          for digital identity and verifiable credentials with TypeScript, NestJS and PostgreSQL.
        </p>
        <p style={{ marginBottom: '1rem' }}>
          I contribute to Credo and the OpenWallet Foundation Labs libraries. My merged work includes
          a package for W3C Bitstring Status List, the ecdsa-jcs-2019 Data Integrity cryptosuite, and
          checks on the certificates that sign SD-JWT VC and mdoc status lists.{' '}
          <Link href="/open-source" style={{ color: 'var(--accent-color)' }}>
            See my open-source work
          </Link>
          .
        </p>
        <p style={{ marginBottom: '1rem' }}>
          At Information Data Systems (IDS), I built the backend for a blockchain-based
          Self-Sovereign Identity (SSI) platform, with REST APIs for issuing, verifying and revoking
          W3C Verifiable Credentials. Earlier, at AyanWorks, I contributed to CREDEBL, an open-source
          identity platform now under LF Decentralized Trust.
        </p>
        <p>
          I hold an <strong>MSc in Software Engineering</strong> from Cardiff University, UK (Merit)
          and a <strong>BE in Computer Engineering</strong> from Pune University (Distinction).
        </p>
      </div>

      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent-color)', fontFamily: "'JetBrains Mono', monospace" }}>
        {'// Education'}
      </h2>
      <div style={{ marginBottom: '2rem' }}>
        {eduList.map((edu) => (
          <div
            key={edu.degree}
            style={{
              background: 'var(--article-bg)',
              border: '1px solid var(--explorer-border)',
              borderRadius: '6px',
              padding: '1rem 1.25rem',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <Image
              src={edu.logo}
              alt={edu.institution}
              width={44}
              height={44}
              style={{ borderRadius: '6px', flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{edu.degree}</div>
              <div style={{ opacity: 0.7, fontSize: '0.88rem' }}>{edu.institution} · {edu.year}</div>
            </div>
            <span
              style={{
                padding: '0.2rem 0.6rem',
                border: '1px solid var(--accent-color)',
                color: 'var(--accent-color)',
                borderRadius: '4px',
                fontSize: '0.78rem',
                fontFamily: "'JetBrains Mono', monospace",
                whiteSpace: 'nowrap',
              }}
            >
              {edu.grade}
            </span>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--accent-color)', fontFamily: "'JetBrains Mono', monospace" }}>
        {'// Connect'}
      </h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {[
          { label: 'GitHub', href: socialLinks.github },
          { label: 'LinkedIn', href: socialLinks.linkedin },
          { label: 'Email', href: `mailto:${socialLinks.email}` },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid var(--accent-color)',
              color: 'var(--accent-color)',
              borderRadius: '4px',
              fontSize: '0.85rem',
              transition: 'opacity 0.2s',
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
