function SkillPill({ skill, img }: { skill: string; img: string; }) {
  return (
    <div className="skill-pill">
      <img src={img} alt=""/>
      {skill}
    </div>
  );
}
export default SkillPill;