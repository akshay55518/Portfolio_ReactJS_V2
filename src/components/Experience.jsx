import { resumeData } from '../data/resumeData';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';

const Experience = () => (
  <section className="glass panel experience-panel s7" id="experience" data-card-id="experience">
    <h2 className="panel-title">
      <span className="section-index mono">01</span>
      Experience
    </h2>

    <div className="experience-list">
      {resumeData.experience.map((experience, index) => (
        <article className="experience-item" key={`${experience.company}-${experience.role}`}>
          <div className="experience-heading">
            <div>
              <span className="experience-index mono">{String(index + 1).padStart(2, '0')}</span>
              <h3>{experience.role}</h3>
              <p className="experience-company">{experience.company}</p>
            </div>
            <span className="experience-duration mono">{experience.duration}</span>
          </div>

          <ul className="achievement-list">
            {experience.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <CardMoveHandle label="experience" />
    <CardResizeHandle label="experience" />
  </section>
);

export default Experience;
