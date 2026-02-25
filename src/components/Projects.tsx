import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ExternalLink, Github, Star, GitFork, Loader2, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';

interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  updated_at: string;
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/Sivanthsiv/repos?sort=updated&per_page=6`
        );
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setRepos(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  const featured = profile.featuredProjects;

  return (
    <section id="projects" className="relative py-24 bg-gray-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 text-lg">
            Highlighted work &amp; latest repositories from GitHub
          </p>
        </motion.div>

        {/* ── Pinned / Featured Projects ── */}
        {featured.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={18} className="text-violet-400" />
              <span className="text-violet-400 font-semibold text-sm uppercase tracking-widest">
                Pinned Projects
              </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/30 to-purple-500/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative h-full p-6 bg-gradient-to-br from-gray-800/70 to-gray-900/70 backdrop-blur-sm rounded-2xl border border-violet-500/40 hover:border-violet-500/80 transition-all duration-300 flex flex-col shadow-lg shadow-violet-500/10">
                    {/* Pinned badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 px-3 py-1 bg-violet-500/20 border border-violet-500/30 rounded-full">
                        <Sparkles size={12} className="text-violet-400" />
                        <span className="text-violet-400 text-xs font-semibold">Featured</span>
                      </div>
                      <div className="p-2 bg-violet-500/10 rounded-lg">
                        <Github size={20} className="text-violet-400" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed line-clamp-4">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-medium border border-violet-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-700/50">
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                      >
                        <Github size={16} />
                        View Code
                      </a>
                      {project.liveLink && (
                        <>
                          <span className="text-gray-600">|</span>
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                          >
                            <ExternalLink size={16} />
                            Live Demo
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ── GitHub Repos ── */}
        {featured.length > 0 && !loading && !error && repos.length > 0 && (
          <div className="flex items-center gap-2 mb-6">
            <Github size={18} className="text-gray-400" />
            <span className="text-gray-400 font-semibold text-sm uppercase tracking-widest">
              Latest from GitHub
            </span>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 size={48} className="text-violet-400 animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-10">
            <p className="text-gray-400 text-lg">Failed to load GitHub projects.</p>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative h-full p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700 group-hover:border-violet-500/50 transition-all duration-300 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-violet-500/10 rounded-lg">
                      <Github size={24} className="text-violet-400" />
                    </div>
                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Star size={16} />
                        <span>{repo.stargazers_count}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork size={16} />
                        <span>{repo.forks_count}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-violet-400 transition-colors">
                    {repo.name}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 flex-grow line-clamp-3">
                    {repo.description || 'No description available'}
                  </p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {repo.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-medium border border-violet-500/20"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  {repo.language && (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-violet-500" />
                      <span className="text-gray-400 text-sm">{repo.language}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-700">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                    >
                      <Github size={16} />
                      View Code
                    </a>
                    {repo.homepage && (
                      <>
                        <span className="text-gray-600">|</span>
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800/50 hover:bg-gray-800 text-white rounded-full font-semibold border border-gray-700 hover:border-violet-500/50 transition-all duration-300"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
