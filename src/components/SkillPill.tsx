import type { IconType } from 'react-icons/lib';
import styles from './SkillPill.module.css';

function SkillPill({ icon: Icon, skill }: { icon: IconType; skill: string; }) {
  return (
    <div className={styles['skill-pill']}>
      <Icon size={40} aria-hidden="true" />
      {skill}
    </div>
  );
}
export default SkillPill;