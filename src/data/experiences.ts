import visierLogo from '../assets/visier-logo.webp';
import excelarLogo from '../assets/excelar-logo.webp';
import ubcuasLogo from '../assets/ubcuas-logo.webp';

const experiences = [
  {
    logo: visierLogo,
    companyName: 'Visier Inc.',
    role: 'Software Engineer Intern',
    description: "Enabled Visier's AI assistant to answer questions about users' Planning app data, and built API endpoints to download plan data as CSV or JSON Lines and re-upload it as CSV",
    startDate: 'May 2026',
    endDate: 'Dec 2026',
  },
  {
    logo: excelarLogo,
    companyName: 'Excelar Technologies',
    role: 'Software Engineer Intern',
    description: "Built a healthcare platform's patient data ETL importer and Python SDK for external systems to send and receive data",
    startDate: 'Jan 2026',
    endDate: 'Apr 2026',
  },
  {
    logo: ubcuasLogo,
    companyName: 'UBC Uncrewed Aircraft Systems',
    role: 'Software Developer',
    description:'Building onboard mapping and ground communications software for autonomous drones',
    startDate: 'Sep 2025',
    endDate: 'Present',
  },
];

export default experiences;