import React, { useState, useMemo } from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../constants';
import { Github, ExternalLink } from 'lucide-react';

const ProjectsGrid: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'AI/ML', 'Data Science', 'Full Stack', 'Frontend'];

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="scroll-mt-24 py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">AI/ML Project Highlights</h2>
          <p className="text-slate-400 max-w-xl mb-6">
            A collection of technical projects showcasing my journey in artificial intelligence, computer vision, and building intelligent data-driven applications.
          </p>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === cat 
                    ? 'bg-white text-background' 
                    : 'bg-surface text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Project Cards */}
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* "See More" Card - positioned as the last item in the grid */}
          <div className="group relative bg-surface rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col h-full items-center justify-center p-8 text-center min-h-[400px]">
             <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
               <Github className="w-10 h-10 text-primary group-hover:text-primary/80 transition-colors" />
             </div>
             
             <p className="text-slate-300 text-lg font-medium mb-6">
               Explore all my AI/ML research and code repositories:
             </p>
             
             <a 
                href="https://github.com/Milcent010112?tab=repositories" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors text-base break-all hover:underline flex flex-col items-center gap-2"
              >
                github.com/Milcent010112/repositories
                <ExternalLink className="w-4 h-4 mt-1" />
              </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;