// import { useState } from 'react';

function ExperienceItem({ logo, companyName, role, description, startDate, endDate }: { logo: string, companyName: string, role: string, description: string, startDate: string, endDate: string }) {
  // const [expanded, setExpanded] = useState(false);

  return (
    <>
      <img src={logo} alt=""/>
      <div className="company-info">
        <h3>{companyName}</h3>
        <p className="role-info">{role}</p>
      </div>
      <p className="experience-description">{description}</p>
      <span>{startDate} &ndash; {endDate}</span>
    </>
  );
}

export default ExperienceItem;