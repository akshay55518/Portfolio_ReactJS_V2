import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
            <span className="text-accent font-mono text-xl">01.</span>
            About Me
          </h2>

          <div className="glass p-8 rounded-2xl border-accent/10 relative overflow-hidden group">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute top-0 left-0 h-1 bg-gradient-to-r from-accent to-transparent opacity-50"
            />
            <p className="text-lg text-slate-300 leading-relaxed mb-6 italic">
              "Backend Developer focused on reliable APIs, secure authentication, and scalable Python systems."
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              {resumeData.professionalSummary}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
