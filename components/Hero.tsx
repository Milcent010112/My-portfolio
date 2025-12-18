import React from 'react';
import { Github, Linkedin, FileText } from 'lucide-react';
import { USER_INFO } from '../constants';

interface HeroProps {
  onNavigateToResume: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigateToResume }) => {
  // Reusable image component for responsive placement
  const ProfileImage = () => (
    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl transform scale-110"></div>
        
        {/* Image Container */}
        <div className="relative w-full h-full rounded-full border-4 border-slate-800 overflow-hidden shadow-2xl group z-10">
          <img 
            src={USER_INFO.profileImage} 
            alt={USER_INFO.name} 
            className="w-full h-full object-cover transition-all duration-500 scale-100 group-hover:scale-105"
          />
        </div>
    </div>
  );

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content Column */}
        <div className="order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <p className="text-primary font-bold tracking-widest mb-2 text-sm md:text-base animate-fade-in-up opacity-0 uppercase" style={{ animationDelay: '0ms' }}>
            Hi there 👋 I’m
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight animate-fade-in-up opacity-0 uppercase" style={{ animationDelay: '100ms' }}>
            {USER_INFO.name}
          </h1>

          {/* Mobile Image Placement (Visible on Mobile, Hidden on Desktop) */}
          <div className="lg:hidden mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '200ms' }}>
            <ProfileImage />
          </div>

          <h2 className="text-xl md:text-3xl font-medium text-slate-400 mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '200ms' }}>
            {USER_INFO.title}
          </h2>

          <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed animate-fade-in-up opacity-0 whitespace-pre-wrap" style={{ animationDelay: '300ms' }}>
            {USER_INFO.bio}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 animate-fade-in-up opacity-0" style={{ animationDelay: '400ms' }}>
             <button 
               onClick={onNavigateToResume}
               className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded font-bold transition-all flex items-center gap-2 shadow-lg shadow-primary/25"
             >
               <FileText className="w-5 h-5" /> View My resume
             </button>
             
             <div className="flex items-center gap-6">
                <a href={USER_INFO.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-all transform hover:scale-110">
                  <Github className="w-8 h-8" />
                </a>
                <a href={USER_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#0077b5] transition-all transform hover:scale-110">
                  <Linkedin className="w-8 h-8" />
                </a>
             </div>
          </div>
        </div>

        {/* Desktop Image Placement (Hidden on Mobile, Visible on Desktop) */}
        <div className="hidden lg:flex order-2 justify-center py-10 lg:py-0 animate-fade-in-up opacity-0" style={{ animationDelay: '200ms' }}>
            <ProfileImage />
        </div>

      </div>
    </section>
  );
};

export default Hero;