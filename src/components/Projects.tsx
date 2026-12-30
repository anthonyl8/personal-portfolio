import ProjectItem from './ProjectItem';
import projects from '../data/projects';
import styles from './Projects.module.css';

function Projects() {
  return (
    <section id="projects">
      <h2>Selected Projects</h2>
      <ul className={styles['project-list']}>
        {projects.map(project => (
          <li key={project.projectName}>
            <ProjectItem
              imageAltText={project.imageAltText}
              logo={project.logo}
              projectName={project.projectName}
              description={project.description}
              techStack={project.techStack}
              link={project.link}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects;