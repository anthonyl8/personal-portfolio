import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

function ProjectItem({ logo, imageAltText, projectName, description, techStack, link }: { logo: string, imageAltText: string, projectName: string, description: string, techStack: string[], link: string }) {
  return (
    <>
      <img src={logo} alt={imageAltText} />
      <div>
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${projectName} on GitHub`}>
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
        <h3>{projectName}</h3>
        <p>{description}</p>
        <p className="tech-stack">{techStack.join(', ')}</p>
      </div>
    </>
  );
}

export default ProjectItem;