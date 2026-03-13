'use client';

import Image from 'next/image';
import styles from '@/styles/Titlebar.module.css';

interface TitlebarProps {
  onOpenCommandPalette?: () => void;
}

const Titlebar = ({ onOpenCommandPalette }: TitlebarProps) => {
  return (
    <section className={styles.titlebar}>
      <Image
        src="/logos/vscode_icon.svg"
        alt="VSCode Icon"
        height={15}
        width={15}
        className={styles.icon}
      />
      <div className={styles.items}>
        <p className={styles.menuItem}>File</p>
        <p className={styles.menuItem}>Edit</p>
        <p
          className={styles.menuItem}
          onClick={onOpenCommandPalette}
          title="Open Command Palette (Ctrl+Shift+P)"
        >
          View
        </p>
        <p className={styles.menuItem}>Go</p>
        <p className={styles.menuItem}>Run</p>
        <p className={styles.menuItem}>Terminal</p>
        <p className={styles.menuItem}>Help</p>
      </div>
      <p className={styles.title}>Pranav Laygude - Visual Studio Code</p>
      <div className={styles.windowButtons}>
        <span className={styles.minimize} />
        <span className={styles.maximize} />
        <span className={styles.close} />
      </div>
    </section>
  );
};

export default Titlebar;
