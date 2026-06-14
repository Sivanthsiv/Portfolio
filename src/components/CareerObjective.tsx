import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Target } from 'lucide-react';
import { profile } from '../data/profile';

export default function CareerObjective() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="objective" className="relative py-20 bg-gradient-to-b from-gray-800 to-gray-900" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Career Objective
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-gray-900/90 to-purple-500/10 p-8 md:p-10"
        >
          <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="p-3 bg-violet-500/10 rounded-xl border border-violet-500/20">
                <Target size={22} className="text-violet-400" />
              </div>
              <div className="p-3 bg-violet-500/10 rounded-xl border border-violet-500/20">
                <Briefcase size={22} className="text-violet-400" />
              </div>
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-gray-200 mb-8">
              {profile.careerObjective}
            </p>

            <div className="flex flex-wrap gap-3">
              {profile.objectiveFocus.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
