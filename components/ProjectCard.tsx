import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github, ChevronRight, X, Home } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBackToHome = () => {
    setIsModalOpen(false);
    window.location.hash = "#home";
  };

  return (
    <>
      <div className="group relative bg-surface rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col h-full">
        {/* Image Area */}
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10 opacity-60" />
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 z-20">
            <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </div>
          
          <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 border border-slate-700">
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
               <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 border border-slate-700">
               +{project.tags.length - 3}
             </span>
            )}
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
            <div className="flex gap-4">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors" title="View Source">
                <Github className="w-5 h-5" />
              </a>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors" title="View Live Demo">
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
            >
              Details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-surface w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl relative max-h-[90vh] overflow-y-auto flex flex-col">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-64 relative shrink-0">
               <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
               <div className="absolute bottom-6 left-6">
                 <h2 className="text-3xl font-bold text-white mb-2">{project.title}</h2>
                 <div className="flex gap-2">
                    {project.category && <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">{project.category}</span>}
                    <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-sm font-medium">{project.updatedAt}</span>
                 </div>
               </div>
            </div>

            <div className="p-8 flex-1">
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-3">Project Overview</h3>
                <p className="text-slate-300 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-md text-sm text-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <a 
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-center transition-colors flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Github className="w-4 h-4 text-primary" /> View Code
                </a>
                {project.demoUrl && (
                  <a 
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium text-center transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-800">
                <button 
                  onClick={handleBackToHome}
                  className="w-full py-3 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 font-medium text-center transition-colors flex items-center justify-center gap-2"
                >
                  <Home className="w-4 h-4" /> Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;