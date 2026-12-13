import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { CardMoveHandle, CardResizeHandle } from './CardLayoutEditor';

const Contact = () => {
  const { personalDetails } = resumeData;

  return (
    <section className="glass contact-card" id="contact" data-card-id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p className="lbl mono">05 / Contact</p>
        <h2 id="contact-title">
          Have something to build? <span className="hl">Let&apos;s talk.</span>
        </h2>
        <p>
          I&apos;m open to discussing backend engineering, SaaS products, and new opportunities.
        </p>
      </div>

      <div className="contact-details">
        <a className="btn btn-primary contact-email" href={`mailto:${personalDetails.email}`}>
          <Mail size={18} aria-hidden="true" />
          {personalDetails.email}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>

        <a className="contact-detail mono" href={`tel:${personalDetails.phone}`}>
          <Phone size={15} aria-hidden="true" />
          {personalDetails.phone}
        </a>
        <span className="contact-detail mono">
          <MapPin size={15} aria-hidden="true" />
          {personalDetails.location}
        </span>

        <div className="contact-socials">
          <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={19} aria-hidden="true" />
          </a>
          <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={19} aria-hidden="true" />
          </a>
          <a href={personalDetails.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
      <CardMoveHandle label="contact" />
      <CardResizeHandle label="contact" />
    </section>
  );
};

export default Contact;
