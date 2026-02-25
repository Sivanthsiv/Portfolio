import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent mb-2">
              {profile.name}
            </h3>
            <p className="text-gray-400 text-sm">
              Building the future, one line of code at a time
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={20} className="text-gray-300 hover:text-white transition-colors" />
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} className="text-gray-300 hover:text-white transition-colors" />
            </a>

            <a
              href={profile.gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={20} className="text-gray-300 hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-red-500 fill-current" /> by {profile.name}
          </p>
          <p className="text-gray-500 text-xs mt-2">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
