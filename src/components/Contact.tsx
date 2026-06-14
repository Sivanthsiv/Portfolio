import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, MapPin, Github, Linkedin, Phone, Globe, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="relative py-24 bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Reach out directly through any of these channels for opportunities, collaborations, or project discussions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              <p className="text-gray-400 leading-relaxed">
                Feel free to connect using email, phone, LinkedIn, GitHub, or my portfolio link.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/40 p-5">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <Mail size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a
                    href={profile.gmailLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-violet-400 transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/40 p-5">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <Phone size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <a href={profile.phoneLink} className="text-gray-400 hover:text-violet-400 transition-colors">
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/40 p-5">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <MapPin size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Location</h4>
                  <p className="text-gray-400">{profile.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/40 p-5">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <Globe size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Portfolio</h4>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-violet-400 transition-colors break-all"
                  >
                    {profile.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-gray-800/40 p-5 sm:col-span-2">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <Linkedin size={24} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">LinkedIn</h4>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-violet-400 transition-colors break-all"
                  >
                    linkedin.com/in/sivanthm
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-gray-900/80 to-purple-500/10 p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Connect Directly</h3>
            <p className="text-gray-400 leading-relaxed mb-8">
              Prefer a quick route? Use these direct links to view my profiles or contact me instantly.
            </p>

            <div className="space-y-4">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-800/50 px-5 py-4 text-white hover:border-violet-500/50 transition-all duration-300"
              >
                <span className="flex items-center gap-3">
                  <Github size={20} className="text-violet-400" />
                  GitHub
                </span>
                <ArrowUpRight size={18} className="text-gray-400" />
              </a>

              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-800/50 px-5 py-4 text-white hover:border-violet-500/50 transition-all duration-300"
              >
                <span className="flex items-center gap-3">
                  <Linkedin size={20} className="text-violet-400" />
                  LinkedIn
                </span>
                <ArrowUpRight size={18} className="text-gray-400" />
              </a>

              <a
                href={profile.gmailLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-800/50 px-5 py-4 text-white hover:border-violet-500/50 transition-all duration-300"
              >
                <span className="flex items-center gap-3">
                  <Mail size={20} className="text-violet-400" />
                  Email Me
                </span>
                <ArrowUpRight size={18} className="text-gray-400" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
