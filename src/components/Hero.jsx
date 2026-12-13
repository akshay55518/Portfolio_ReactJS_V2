import { ArrowUpRight, FileDown, Github, Instagram, Linkedin } from 'lucide-react';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';
import { resumeData } from '../data/resumeData';

const Hero = () => {
  const { personalDetails } = resumeData;
  const currentRole = resumeData.experience.find((experience) =>
    experience.duration.includes('Present'),
  );

  const focusAreas = [
    {
      id: 'saas-platforms',
      title: 'SaaS platforms',
      description: 'Multi-tenant products for hospitality, CRM, and HR.',
    },
    {
      id: 'apis-access',
      title: 'APIs & access',
      description: 'REST APIs, authentication, and scope-aware permissions.',
    },
    {
      id: 'cloud-integrations',
      title: 'Cloud integrations',
      description: 'AWS, payments, messaging, and translation services.',
    },
    {
      id: 'async-realtime',
      title: 'Async & real-time',
      description: 'Background jobs, SLA workflows, and WebSocket features.',
    },
  ];

  const socials = [
    { label: 'GitHub', href: personalDetails.github, Icon: Github },
    { label: 'LinkedIn', href: personalDetails.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: personalDetails.instagram, Icon: Instagram },
  ];

  return (
    <div className="bento hero-grid">
      <section className="glass hero-copy s8" id="top" data-card-id="hero-intro" aria-labelledby="hero-title">
        <p className="hero-kicker mono">
          {personalDetails.title2} <span aria-hidden="true">·</span> {personalDetails.location}
        </p>
        <h1 id="hero-title">
          I build the backend that keeps products <span className="hl">running.</span>
        </h1>
        <p className="hero-description">{resumeData.professionalSummary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            See my work <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="btn btn-secondary" href="#contact">
            Get in touch
          </a>
        </div>
        <CardMoveHandle label="intro" />
        <CardResizeHandle label="intro" />
      </section>

      <aside className="glass profile-card s4" data-card-id="profile" aria-label="Profile">
        <div className="profile-photo">
          <img src={personalDetails.profileImage} alt={personalDetails.name} />
        </div>
        <h2>{personalDetails.name}</h2>
        <p>{currentRole ? `${currentRole.role} at ${currentRole.company}` : personalDetails.title}</p>
        <div className="profile-links">
          {socials.map(({ label, href, Icon }) => (
            <a
              className="profile-link"
              href={href}
              key={label}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </a>
          ))}
          <a className="profile-link" href={personalDetails.resumeLink} download>
            <FileDown size={16} aria-hidden="true" />
            Résumé
          </a>
        </div>
        <CardMoveHandle label="profile" />
        <CardResizeHandle label="profile" />
      </aside>

      <div className="focus-heading s12" data-layout-anchor-id="focus-heading">
        <p className="lbl mono">Core focus</p>
        <p className="focus-summary mono">Systems that work reliably in production</p>
      </div>

      {focusAreas.map((area) => (
        <article className="glass focus-card s3" data-card-id={`focus-${area.id}`} key={area.id}>
          <span className="focus-mark" aria-hidden="true" />
          <div>
            <h2>{area.title}</h2>
            <p>{area.description}</p>
          </div>
          <CardMoveHandle label={area.title} />
          <CardResizeHandle label={area.title} />
        </article>
      ))}
    </div>
  );
};

export default Hero;
