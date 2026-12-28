import ProjectItem from './ProjectItem';
import projects from '../data/projects';

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <ul className="project-list">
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