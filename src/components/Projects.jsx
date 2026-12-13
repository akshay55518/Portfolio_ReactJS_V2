import { resumeData } from '../data/resumeData';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';

const projectSize = (index) => {
  if (index === 0) return 's7';
  if (index === 1) return 's5';
  return 's4';
};

const Projects = () => (
  <section className="work-section" aria-labelledby="work-title">
    <div className="work-heading" id="work" data-layout-anchor-id="work-heading">
      <div>
        <p className="lbl mono">A few things I&apos;ve helped build</p>
        <h2 id="work-title">Selected work</h2>
      </div>
      <span className="work-count mono">
        {String(resumeData.projects.length).padStart(2, '0')} projects
      </span>
    </div>

    <div className="bento projects-grid">
      {resumeData.projects.map((project, index) => (
        <article
          className={`glass project-card ${projectSize(index)}`}
          data-card-id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          key={project.title}
          style={{ '--t': index % 2 === 0 ? '#D9382F' : '#8CCB6F' }}
        >
          <div className="project-topline">
            <span className="num mono">{String(index + 1).padStart(2, '0')}</span>
            <span className="project-category mono">{project.category}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tags project-tags">
            {project.frameworks.map((technology) => (
              <span className="tag" key={technology}>{technology}</span>
            ))}
          </div>
          <CardMoveHandle label={project.title} />
          <CardResizeHandle label={project.title} />
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
