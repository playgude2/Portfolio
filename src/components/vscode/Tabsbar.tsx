import Tab from '@/components/vscode/Tab';
import styles from '@/styles/Tabsbar.module.css';

const Tabsbar = () => {
  return (
    <div className={styles.tabs}>
      <Tab icon="/logos/react_icon.svg" filename="home.tsx" path="/" />
      <Tab icon="/logos/html_icon.svg" filename="about.html" path="/about" />
      <Tab icon="/logos/css_icon.svg" filename="experience.css" path="/experience" />
      <Tab icon="/logos/markdown_icon.svg" filename="open-source.md" path="/open-source" />
      <Tab icon="/logos/js_icon.svg" filename="skills.js" path="/skills" />
      <Tab icon="/logos/json_icon.svg" filename="projects.json" path="/projects" />
      <Tab icon="/logos/markdown_icon.svg" filename="contact.md" path="/contact" />
      <Tab icon="/logos/pdf_icon.svg" filename="resume.pdf" path="/resume" />
    </div>
  );
};

export default Tabsbar;
