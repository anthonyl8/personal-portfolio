import styles from './ExperienceItem.module.css';

function ExperienceItem({ logo, companyName, role, description, startDate, endDate }: { logo: string, companyName: string, role: string, description: string, startDate: string, endDate: string }) {

  return (
    <>
      <img className={styles.logo} src={logo} alt=""/>
      <div className={styles['company-info']}>
        <h3>{companyName}</h3>
        <p className={styles['role-info']}>{role}</p>
      </div>
      <p className={styles.description}>{description}</p>
      <span className={styles.dates}>{startDate} &ndash; {endDate}</span>
    </>
  );
}

export default ExperienceItem;