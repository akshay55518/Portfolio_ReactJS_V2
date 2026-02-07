import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 bg-primary relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="text-accent font-mono text-xl">02.</span>
            Technical Arsenal
          </h2>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
          >
            {resumeData.skills.map((skillGroup, idx) => (
              <motion.div
                key={skillGroup.category}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className={`glass p-6 rounded-xl border-accent/5 hover:border-accent/20 transition-all hover:shadow-xl hover:shadow-accent/5 break-inside-avoid-column ${idx % 3 === 0 ? 'min-h-[200px]' : idx % 3 === 1 ? 'min-h-[220px]' : 'min-h-[180px]'
                  } flex flex-col justify-center`}
              >
                <h3 className="text-accent font-mono mb-4 text-sm font-semibold tracking-wider uppercase">
                  {skillGroup.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <li
                      key={skill}
                      className="bg-slate-800/50 text-slate-300 px-3 py-1 rounded text-sm font-medium border border-slate-700/50"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
