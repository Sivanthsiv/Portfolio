import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Zap, Target, TrendingUp } from 'lucide-react';
import { profile } from '../data/profile';

const iconMap = { Brain, Zap, Target, TrendingUp } as Record<string, React.ElementType>;

export default function Strengths() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-16 bg-gradient-to-b from-gray-900 to-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Core Strengths
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profile.strengths.map((strength, index) => {
            const Icon = iconMap[strength.icon];
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative h-full p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700 group-hover:border-violet-500/50 transition-all duration-300 text-center">
                  <motion.div
                    className="mb-4 mx-auto p-4 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-xl w-fit"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {Icon && <Icon size={32} className="text-violet-400" />}
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-violet-400 transition-colors">
                    {strength.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{strength.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
