import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Phone, MapPin, FileDown, Cpu, Linkedin, Instagram, Brain } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Hero = () => {
    const { personalDetails } = resumeData;

    return (
        <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative overflow-hidden bg-mesh">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center z-10"
            >
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.1
                    }}
                    className="mb-8 relative"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="w-50 h-50 md:w-50 md:h-50 mx-auto rounded-full p-1 bg-gradient-to-tr from-accent to-blue-500 shadow-2xl shadow-accent/20"
                    >
                        <img
                            src={personalDetails.profileImage}
                            alt={personalDetails.name}
                            className="w-full h-full object-cover rounded-full border-5 border-primary bg-secondary"
                        />
                    </motion.div>
                    <div className="absolute -bottom-2 -right-2 md:bottom-0 md:right-0 bg-accent text-primary p-2 rounded-full shadow-lg">
                        <Brain size={20} />
                    </div>
                </motion.div>

                <motion.p
                    className="text-accent font-mono mb-4 tracking-widest uppercase text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {personalDetails.title2}
                </motion.p>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    {personalDetails.name}
                </h1>

                <h2 className="text-2xl md:text-3xl text-slate-400 font-medium mb-8">
                    {personalDetails.title}
                </h2>

                <div className="flex flex-wrap justify-center gap-6 mb-12 text-slate-400">
                    <span className="flex items-center gap-2">
                        <MapPin size={18} className="text-accent" />
                        {personalDetails.location}
                    </span>
                    <a href={`mailto:${personalDetails.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                        <Mail size={18} className="text-accent" />
                        {personalDetails.email}
                    </a>
                    <a href={`tel:${personalDetails.phone}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                        <Phone size={18} className="text-accent" />
                        {personalDetails.phone}
                    </a>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    <motion.a
                        href={personalDetails.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-white hover:text-primary px-6 py-3 rounded-full font-medium transition-colors border border-slate-700 hover:border-white"
                    >
                        <Github size={20} />
                        GitHub
                    </motion.a>

                    <motion.a
                        href={personalDetails.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-[#0077b5] px-6 py-3 rounded-full font-medium transition-colors border border-slate-700 hover:border-[#0077b5]"
                    >
                        <Linkedin size={20} />
                        LinkedIn
                    </motion.a>

                    <motion.a
                        href={personalDetails.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-slate-800 hover:bg-[#e4405f] px-6 py-3 rounded-full font-medium transition-colors border border-slate-700 hover:border-[#e4405f]"
                    >
                        <Instagram size={20} />
                        Instagram
                    </motion.a>

                    <motion.a
                        href={personalDetails.resumeLink}
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary px-6 py-3 rounded-full font-bold transition-colors shadow-lg shadow-accent/20"
                    >
                        <FileDown size={20} />
                        Download Resume
                    </motion.a>
                </div>
            </motion.div>

            <motion.div
                className="flex gap-5 absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    className="w-3 h-3 bg-accent rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="w-3 h-3 bg-accent rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4, // 👈 offset bounce
                    }}
                />
            </motion.div>

        </section>
    );
};

export default Hero;
