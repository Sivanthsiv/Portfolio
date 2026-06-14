import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Eye, ArrowDown } from 'lucide-react';
import Particles from './Particles';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { profile } from '../data/profile';

export default function Hero() {
  const typedText = useTypingEffect(profile.roles, 120, 80, 1500);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Particles />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
              Welcome to my portfolio
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-violet-200 to-purple-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>

          <div className="h-16 mb-6">
            <h2 className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-light">
              {profile.tagline} | <span className="text-violet-400 font-medium">{typedText}</span>
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            {profile.heroBlurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10 text-sm"
          >
            <span className="px-4 py-2 bg-gray-800/60 border border-gray-700 rounded-full text-gray-300">
              {profile.location}
            </span>
            <a
              href={profile.phoneLink}
              aria-label="Call Sivanth"
              className="px-4 py-2 bg-gray-800/60 border border-gray-700 rounded-full text-gray-300 hover:text-white hover:border-violet-500/50 transition-colors"
            >
              {profile.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={scrollToProjects}
              className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-full font-semibold shadow-lg shadow-violet-500/50 hover:shadow-violet-500/70 transition-all duration-300 flex items-center gap-2"
            >
              View Projects
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>

            <a
              href={profile.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gray-800/50 hover:bg-gray-800 text-white rounded-full font-semibold border border-gray-700 hover:border-violet-500/50 backdrop-blur-sm transition-all duration-300 flex items-center gap-2"
            >
              <Eye size={18} />
              View Resume
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gray-800/50 hover:bg-gray-800 text-white rounded-full font-semibold border border-gray-700 hover:border-violet-500/50 backdrop-blur-sm transition-all duration-300 flex items-center gap-2"
            >
              <Linkedin size={18} />
              Visit LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
            >
              <Github size={24} className="text-gray-300 hover:text-white transition-colors" />
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={24} className="text-gray-300 hover:text-white transition-colors" />
            </a>

            <a
              href={profile.gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
            >
              <Mail size={24} className="text-gray-300 hover:text-white transition-colors" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown size={32} className="text-violet-400 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
