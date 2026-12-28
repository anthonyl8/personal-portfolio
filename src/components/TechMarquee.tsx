import SkillPill from './SkillPill';
import skillsToImg from '../data/skills';

function TechMarquee() {
  return (
    <div className="tech-marquee">
      {Object.entries(skillsToImg).map(([skill, img]) => (
        <SkillPill key={skill} skill={skill} img={img} />
      ))}
    </div>
  );
}
export default TechMarquee;