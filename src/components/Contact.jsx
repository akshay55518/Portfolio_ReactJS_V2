import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import { Mail, Phone, Github, MapPin, Send, Linkedin, Instagram } from 'lucide-react';

const Contact = () => {
  const { personalDetails } = resumeData;

  return (
    <section id="contact" className="py-24 px-4 bg-primary relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
          <p className="text-slate-400 mb-12 text-lg max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <motion.a
              href={`mailto:${personalDetails.email}`}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-2xl border-accent/10 flex flex-col items-center gap-4 hover:border-accent/40 transition-all group"
            >
              <div className="bg-accent/10 p-4 rounded-full text-accent group-hover:scale-110 transition-transform">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold text-white">Email</h3>
              <p className="text-slate-400">{personalDetails.email}</p>
            </motion.a>

            <motion.a
              href={`tel:${personalDetails.phone}`}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-2xl border-accent/10 flex flex-col items-center gap-4 hover:border-accent/40 transition-all group"
            >
              <div className="bg-accent/10 p-4 rounded-full text-accent group-hover:scale-110 transition-transform">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-bold text-white">Phone</h3>
              <p className="text-slate-400">{personalDetails.phone}</p>
            </motion.a>
          </div>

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
            className="flex justify-center gap-8 text-slate-500 mb-16"
          >
            <motion.a
              variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
              href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"
            >
              <Github size={28} />
            </motion.a>
            <motion.a
              variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
              href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0077b5] transition-colors"
            >
              <Linkedin size={28} />
            </motion.a>
            <motion.a
              variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
              href={personalDetails.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#e4405f] transition-colors"
            >
              <Instagram size={28} />
            </motion.a>
            <motion.div
              variants={{ hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0 } }}
              className="flex items-center gap-2"
            >
              <MapPin size={28} />
              <span className="text-sm font-medium">{personalDetails.location}</span>
            </motion.div>
          </motion.div>

          <div className="border-t border-slate-800 pt-8 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} {personalDetails.name}. Built with React & Tailwind CSS.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
