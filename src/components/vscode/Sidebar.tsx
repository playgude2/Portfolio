'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  VscAccount,
  VscSettings,
  VscMail,
  VscGithubAlt,
  VscGitPullRequest,
  VscCode,
  VscFiles,
} from 'react-icons/vsc';
import styles from '@/styles/Sidebar.module.css';

const sidebarTopItems = [
  { Icon: VscFiles, path: '/', title: 'Explorer' },
  { Icon: VscGitPullRequest, path: '/open-source', title: 'Open Source' },
  { Icon: VscGithubAlt, path: '/projects', title: 'Projects' },
  { Icon: VscCode, path: '/skills', title: 'Skills' },
  { Icon: VscMail, path: '/contact', title: 'Contact' },
];

const sidebarBottomItems = [
  { Icon: VscAccount, path: '/about', title: 'About' },
  { Icon: VscSettings, path: '/settings', title: 'Settings' },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        {sidebarTopItems.map(({ Icon, path, title }) => (
          <Link href={path} key={path} title={title}>
            <div
              className={`${styles.iconContainer} ${
                pathname === path ? styles.active : ''
              }`}
            >
              <Icon
                size={24}
                className={styles.icon}
                style={{
                  color:
                    pathname === path
                      ? 'rgb(225, 228, 232)'
                      : 'rgb(106, 115, 125)',
                }}
              />
            </div>
          </Link>
        ))}
      </div>
      <div className={styles.sidebarBottom}>
        {sidebarBottomItems.map(({ Icon, path, title }) => (
          <Link href={path} key={path} title={title}>
            <div
              className={`${styles.iconContainer} ${
                pathname === path ? styles.active : ''
              }`}
            >
              <Icon
                size={24}
                className={styles.icon}
                style={{
                  color:
                    pathname === path
                      ? 'rgb(225, 228, 232)'
                      : 'rgb(106, 115, 125)',
                }}
              />
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
