import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import styles from './ProjectItem.module.css';

function ProjectItem({ logo, imageAltText, projectName, description, techStack, link }: { logo: string, imageAltText: string, projectName: string, description: string, techStack: string[], link: string }) {
  return (
    <article className={styles.card}>
      <img src={logo} alt={imageAltText} className={styles.logo} />
      <div className={styles.info}>
        <div className={styles['title-row']}>
          <h3>{projectName}</h3>
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${projectName} on GitHub`}>
            <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </div>
        <p>{description}</p>
        <ul className={styles['tech-stack']}>
          {techStack.map(tech => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ProjectItem;