import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Globe, Database, Wrench, Server, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';

const iconMap = { Code, Globe, Database, Wrench, Server, Sparkles } as Record<string, React.ElementType>;

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Skills &amp; Technologies
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {profile.skills.map((category, categoryIndex) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="group relative"
              >
                <div className="relative p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 group-hover:border-violet-500/50 transition-all duration-300 h-full">
                  <div className={`mb-4 p-3 bg-gradient-to-br ${category.color} bg-opacity-10 rounded-lg w-fit`}>
                    {Icon && <Icon size={28} className="text-violet-400" />}
                  </div>

                  <h3 className="text-white font-semibold text-lg mb-4">{category.title}</h3>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.4, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        className={`px-4 py-2 bg-gradient-to-r ${category.color} bg-opacity-10 text-gray-300 rounded-full text-sm font-medium border border-gray-600 hover:border-opacity-50 hover:shadow-lg transition-all duration-300 cursor-default`}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 text-lg">
            Always learning and expanding my skill set to stay current with industry trends
          </p>
        </motion.div>
      </div>
    </section>
  );
}
