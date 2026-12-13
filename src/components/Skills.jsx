import { resumeData } from '../data/resumeData';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';

const Skills = () => (
  <section className="glass panel skills-panel s5" id="skills" data-card-id="skills">
    <h2 className="panel-title">
      <span className="section-index mono">02</span>
      Skills
    </h2>

    <div className="skill-groups">
      {resumeData.skills.map((group) => (
        <div className="skill-group" key={group.category}>
          <h3 className="mono">{group.category}</h3>
          <div className="tags">
            {group.items.map((skill) => (
              <span className="tag" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <CardMoveHandle label="skills" />
    <CardResizeHandle label="skills" />
  </section>
);

export default Skills;
