import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { ExternalLink, Database, ShieldCheck, Cpu } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 bg-primary">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="text-accent font-mono text-xl">04.</span>
            Key Contributions
          </h2>

          <div className="space-y-16">
            {resumeData.projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-12">
                  <motion.div
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="glass p-8 rounded-2xl border-accent/10 relative overflow-hidden group hover:border-accent/40 transition-all"
                  >
                    <div className="absolute top-0 right-0 p-4 text-accent/20">
                      <Cpu size={100} />
                    </div>

                    <h3 className="text-2xl font-bold mb-4 text-white hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 mb-6 text-lg max-w-2xl">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {project.highlights.map((highlight, i) => (
                        <div key={i} className="flex gap-3 text-slate-400 text-sm">
                          <span className="text-accent shrink-0">✔</span>
                          {highlight}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-3">
                      {project.frameworks && project.frameworks.map((tech, i) => (
                        <span key={i} className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-wider px-3 py-1 rounded-full border border-slate-800/50 hover:border-accent/30 transition-colors">
                          <div className="w-1 h-1 rounded-full bg-accent/40" /> {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
