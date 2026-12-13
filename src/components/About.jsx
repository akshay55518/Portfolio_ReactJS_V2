import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const About = () => {
  return (
    <section id="about" className="se-section bg-secondary/25">
      <div className="se-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="se-title mb-8">
            <span className="se-index">01.</span>
            About Me
          </h2>

          <div className="se-card se-card-pad border-accent/10 relative overflow-hidden group">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute top-0 left-0 h-1 bg-gradient-to-r from-accent to-transparent opacity-50"
            />
            {/* UI REDESIGN: keep quote verbatim; present as code-comment style. */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 italic font-mono">
              &quot;Backend Developer building production multi-tenant SaaS platforms, robust REST APIs, and scalable distributed systems.&quot;
            </p>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {resumeData.professionalSummary}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
