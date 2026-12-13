import { resumeData } from '../data/resumeData';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';

const Education = () => (
  <div className="bento education-grid">
    <section className="glass panel education-panel s12" id="education" data-card-id="education" aria-labelledby="education-title">
      <div className="education-heading">
        <div>
          <p className="lbl mono">Academic background</p>
          <h2 className="panel-title" id="education-title">
            <span className="section-index mono">04</span>
            Education
          </h2>
        </div>
      </div>

      <div className="education-list">
        {resumeData.education.map((education) => (
          <article className="education-item" key={education.degree}>
            <div>
              <h3>{education.degree}</h3>
              <p>{education.institution}</p>
            </div>
            <span className="tag education-year">{education.year}</span>
          </article>
        ))}
      </div>
      <CardMoveHandle label="education" />
      <CardResizeHandle label="education" />
    </section>
  </div>
);

export default Education;
