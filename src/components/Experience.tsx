import ExperienceItem from './ExperienceItem';
import experiences from '../data/experiences';
import styles from './Experience.module.css';

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
       <ul className={styles['experience-list']}>
        {experiences.map(exp => (
          <li key={exp.companyName} className={styles['experience-item']}>
            <ExperienceItem
              logo={exp.logo}
              companyName={exp.companyName}
              role={exp.role}
              description={exp.description}
              startDate={exp.startDate}
              endDate={exp.endDate}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Experience;