import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="experience" className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-800" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
                            Work Experience
                        </span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full" />
                </motion.div>

                <div className="relative max-w-4xl mx-auto">

                    {/* Empty state placeholder */}
                    {profile.experience.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col items-center justify-center py-16 px-8 bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-2xl border border-dashed border-violet-500/30 text-center"
                        >
                            <div className="p-5 bg-violet-500/10 rounded-full mb-5">
                                <Briefcase size={36} className="text-violet-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">No experience added yet</h3>
                            <p className="text-gray-400 text-sm max-w-md mb-4">
                                Add your internships, jobs, or freelance work to <code className="text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded">src/data/profile.ts</code> under the <code className="text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded">experience</code> array.
                            </p>
                            <span className="px-4 py-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-full text-xs font-medium">
                                Coming Soon
                            </span>
                        </motion.div>
                    )}

                    {/* Timeline line — only show when there are entries */}
                    {profile.experience.length > 0 && (
                        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-purple-500 to-transparent" />
                    )}

                    {profile.experience.map((job, index) => (
                        <motion.div
                            key={`${job.company}-${index}`}
                            initial={{ opacity: 0, x: -40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="relative pl-16 mb-10"
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-6 top-6 w-4 h-4 bg-violet-500 rounded-full border-4 border-gray-900 transform -translate-x-1/2 shadow-lg shadow-violet-500/50" />

                            <div className="group p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10">
                                {/* Header */}
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-violet-500/10 rounded-lg group-hover:bg-violet-500/20 transition-colors shrink-0">
                                            <Briefcase size={22} className="text-violet-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-white group-hover:text-violet-400 transition-colors">
                                                {job.role}
                                            </h3>
                                            <p className="text-violet-300 font-medium mt-0.5">{job.company}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0 ml-16 sm:ml-0">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                                            <Calendar size={14} />
                                            <span>{job.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                                            <MapPin size={14} />
                                            <span>{job.location}</span>
                                        </div>
                                        {job.current && (
                                            <span className="px-3 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-semibold">
                                                Current
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Bullet points */}
                                {job.description.length > 0 && (
                                    <ul className="space-y-2 mb-4 ml-1">
                                        {job.description.map((point, i) => (
                                            <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                                                <span className="mt-1.5 w-1.5 h-1.5 bg-violet-400 rounded-full shrink-0" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Skills used */}
                                {job.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-700/50">
                                        {job.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-medium border border-violet-500/20"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
