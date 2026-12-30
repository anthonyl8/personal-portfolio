import gazeLogo from '../assets/gaze-logo.webp';
import wealthCouncilLogo from '../assets/wealth-council-logo.webp';
import releafLogo from '../assets/releaf-logo.webp';
import guardianEyeLogo from '../assets/guardian-eye-logo.webp';
// import postureXLogo from '../assets/posture-x-logo.webp';

const projects = [
  {
    logo: gazeLogo,
    imageAltText: 'Point with your eyes, direct with your voice',
    projectName: 'Gaze',
    description: 'No-code frontend editor where you point with your eyes and describe changes with your voice',
    techStack: ['React', 'TypeScript', 'Next.js', 'Node.js', 'MediaPipe', 'Electron'],
    link: 'https://github.com/dakshshahani/mhacks'
  },
    {
    logo: wealthCouncilLogo,
    imageAltText: 'Diagram of an orchestrator agent connected to other analysis agents',
    projectName: 'Wealth Council',
    description: "Five-agent council that turns an investment portfolio into a clear report, inspired by Andrej Karpathy's LLM Council",
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'Fetch.ai', 'Gemini', 'FinBERT'],
    link: 'https://github.com/Michael-R-Dickinson/produhacks'
  },
    {
    logo: releafLogo,
    imageAltText: 'ReLeaf logo',
    projectName: 'ReLeaf',
    description: 'Urban planner for cooling interventions to fight climate change and promote sustainable development',
    techStack: ['React', 'JavaScript', 'Python', 'FastAPI', 'NumPy', 'OpenStreetMap', 'PostGIS', 'Deck.gl'],
    link: 'https://github.com/anthonyl8/ReLeaf'
  },
  {
    logo: guardianEyeLogo,
    imageAltText: 'Dashboard showing camera feeds from several rooms',
    projectName: 'Guardian Eye',
    description: 'Elderly monitoring platform to identify falls from live camera feeds and assess their severity',
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'YOLO', 'OpenCV', 'MediaPipe', 'Gemini'],
    link: 'https://github.com/ryanraen/GuardianEye'
  },
// {
//     logo: postureXLogo,
//     imageAltText: 'Dashboard showing posture monitoring app home page',
//     projectName: 'Posture X',
//     description: 'Real-time posture detection platform to analyze and instantly provide feedback to correct posture',
//     techStack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'OpenCV', 'MediaPipe'],
//     link: 'https://github.com/ryanraen/posture-x'
//   },
];

export default projects;