import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  BookOpen,
  Brain,
  Clock3,
  MessageSquare,
  RefreshCw,
  Users,
  Languages,
} from 'lucide-react';
import { profile } from '../data/profile';

const iconMap = {
  BookOpen,
  Brain,
  Clock3,
  MessageSquare,
  RefreshCw,
  Users,
} as Record<string, React.ElementType>;

export default function Strengths() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="strengths" className="relative py-20 bg-gradient-to-b from-gray-900 to-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Soft Skills &amp; Languages
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            The working style and communication strengths I bring alongside technical execution.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {profile.strengths.map((strength, index) => {
            const Icon = iconMap[strength.icon];
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative h-full p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700 group-hover:border-violet-500/50 transition-all duration-300">
                  <div className="mb-4 p-3 bg-violet-500/10 rounded-xl w-fit group-hover:bg-violet-500/20 transition-colors">
                    {Icon && <Icon size={24} className="text-violet-400" />}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-violet-400 transition-colors">
                    {strength.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{strength.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="p-6 md:p-8 bg-gradient-to-br from-gray-800/60 to-gray-900/70 rounded-3xl border border-gray-700"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-violet-500/10 rounded-xl">
              <Languages size={22} className="text-violet-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">Languages</h3>
              <p className="text-gray-400 text-sm">Communication comfort across personal and professional settings.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {profile.languages.map((language, index) => (
              <motion.div
                key={language.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.45 + index * 0.1 }}
                className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-gray-900/60 border border-gray-700"
              >
                <span className="text-white font-medium">{language.name}</span>
                <span className="text-violet-300 text-sm">{language.proficiency}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
