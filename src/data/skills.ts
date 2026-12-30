import type { IconType } from 'react-icons/lib';
import { FaAws, FaDatabase, FaJava, FaMicrochip } from 'react-icons/fa6';
import {
  SiAngular,
  SiC,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiR,
  SiReact,
  SiScala,
  SiTypescript,
} from 'react-icons/si';

const skillsToImg: Record<string, IconType> = {
  // Languages
  'Python': SiPython,
  'TypeScript': SiTypescript,
  'JavaScript': SiJavascript,
  'Java': FaJava,
  'C++': SiCplusplus,
  'C': SiC,
  'SQL': FaDatabase, // SQL has no logo, so this is a generic database icon
  'Scala': SiScala,
  'PHP': SiPhp,
  'R': SiR,
  'HTML': SiHtml5,
  'CSS': SiCss,
  'Assembly': FaMicrochip, // Assembly has no logo either

  // Tools and frameworks
  'React': SiReact,
  'Next.js': SiNextdotjs,
  'Angular': SiAngular,
  'Node.js': SiNodedotjs,
  'FastAPI': SiFastapi,
  'Flask': SiFlask,
  'PostgreSQL': SiPostgresql,
  'AWS': FaAws,
  'Docker': SiDocker,
  'Git': SiGit,
};

export default skillsToImg;
