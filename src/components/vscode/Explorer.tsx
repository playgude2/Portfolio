'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { VscChevronRight } from 'react-icons/vsc';
import styles from '@/styles/Explorer.module.css';

interface ExplorerItem {
  name: string;
  path: string;
  icon: string;
}

const explorerItems: ExplorerItem[] = [
  { name: 'home.tsx', path: '/', icon: '/logos/react_icon.svg' },
  { name: 'about.html', path: '/about', icon: '/logos/html_icon.svg' },
  { name: 'experience.css', path: '/experience', icon: '/logos/css_icon.svg' },
  { name: 'open-source.md', path: '/open-source', icon: '/logos/markdown_icon.svg' },
  { name: 'skills.js', path: '/skills', icon: '/logos/js_icon.svg' },
  { name: 'projects.json', path: '/projects', icon: '/logos/json_icon.svg' },
  { name: 'contact.md', path: '/contact', icon: '/logos/markdown_icon.svg' },
  { name: 'resume.pdf', path: '/resume', icon: '/logos/pdf_icon.svg' },
];

const Explorer = () => {
  const [portfolioOpen, setPortfolioOpen] = useState(true);
  const pathname = usePathname();

  return (
    <aside className={styles.explorer}>
      <div className={styles.title}>Explorer</div>
      <div>
        <div
          className={styles.heading}
          onClick={() => setPortfolioOpen(!portfolioOpen)}
        >
          <VscChevronRight
            className={`${styles.chevron} ${
              portfolioOpen ? styles.chevronRotated : ''
            }`}
          />
          <span>Portfolio</span>
        </div>
        {portfolioOpen && (
          <div>
            {explorerItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div
                  className={`${styles.file} ${
                    pathname === item.path ? styles.fileActive : ''
                  }`}
                >
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={16}
                    height={16}
                  />
                  <span>{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Explorer;
