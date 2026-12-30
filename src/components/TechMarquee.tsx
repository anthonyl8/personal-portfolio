import { useState } from 'react';
import SkillPill from './SkillPill';
import skillsToIcon from '../data/skills';
import styles from './TechMarquee.module.css';
import { FaPlay, FaPause } from "react-icons/fa6";

function TechMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const skillsToIconEntries = Object.entries(skillsToIcon);
  return (
    <div className={styles.container}>
      <button type="button" className={styles.button} onClick={() => setIsPaused(!isPaused)} aria-label={isPaused ? "Play marquee" : "Pause marquee"}>
        {isPaused ? <FaPlay /> : <FaPause />}
      </button>
      <div className={`${styles['tech-marquee']} ${isPaused ? styles.paused : ''}`}>
        <div className={styles.group}>
          {skillsToIconEntries.map(([skill, icon]) => (
          <SkillPill key={skill} skill={skill} icon={icon} />
          ))}
        </div>
        <div className={styles.group} aria-hidden="true">
          {skillsToIconEntries.map(([skill, icon]) => (
          <SkillPill key={skill} skill={skill} icon={icon} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default TechMarquee;