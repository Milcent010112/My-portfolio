import React, { useState } from 'react';
import { Menu, X, Cpu, Brain } from 'lucide-react';
import Hero from './components/Hero';
import ProjectsGrid from './components/ProjectsGrid';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

type ViewState = 'home' | 'resume';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  const navigateTo = (view: ViewState, sectionId?: string) => {
    setCurrentView(view);
    closeMenu();
    
    if (view === 'home') {
      // Small timeout to allow DOM to update if switching from resume view
      setTimeout(() => {
        if (sectionId) {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-slate-200 font-sans selection:bg-primary/30 selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo/Brand Area */}
          <div className="flex items-center">
             <button onClick={() => navigateTo('home')} className="hover:text-primary transition-colors flex items-center gap-2">
                <div className="relative flex items-center justify-center p-2">
                  <Cpu className="w-14 h-14 text-primary animate-[spin_10s_linear_infinite]" />
                  <Brain className="w-7 h-7 text-white absolute" />
                </div>
                <div className="hidden sm:block ml-2 text-left">
                  <p className="text-sm font-bold text-white uppercase tracking-tighter leading-none">AI/ML</p>
                  <p className="text-sm font-bold text-primary uppercase tracking-tighter leading-none">Engineering</p>
                </div>
             </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => navigateTo('home', 'projects')} className="hover:text-white transition-colors">Featured Projects</button>
            <button onClick={() => navigateTo('home', 'skills')} className="hover:text-white transition-colors">Skills</button>
            <button onClick={() => navigateTo('resume')} className={`transition-colors ${currentView === 'resume' ? 'text-white' : 'hover:text-white'}`}>Resume</button>
          </div>
          
          <div className="hidden md:block">
            <button onClick={() => navigateTo('home', 'contact')} className="text-xs px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors font-semibold border border-white/5">
               Contact Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-300 hover:text-white"
            onClick={toggleMenu}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-b border-slate-700 absolute w-full left-0 top-20 shadow-xl animate-fade-in-up">
            <div className="flex flex-col p-4 space-y-4 text-center">
              <button onClick={() => navigateTo('home')} className="text-slate-300 hover:text-white py-2">Home</button>
              <button onClick={() => navigateTo('home', 'projects')} className="text-slate-300 hover:text-white py-2">Featured Projects</button>
              <button onClick={() => navigateTo('home', 'skills')} className="text-slate-300 hover:text-white py-2">Skills</button>
              <button onClick={() => navigateTo('resume')} className="text-slate-300 hover:text-white py-2">Resume</button>
              <button onClick={() => navigateTo('home', 'contact')} className="text-primary hover:text-primary/80 font-medium py-2">Contact Me</button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {currentView === 'home' ? (
          <>
            <Hero onNavigateToResume={() => navigateTo('resume')} />
            <ProjectsGrid />
            <Skills />
            <Contact onNavigateToResume={() => navigateTo('resume')} />
          </>
        ) : (
          <Resume onBack={() => navigateTo('home')} />
        )}
      </main>

      <ChatWidget />
      <Footer />
    </div>
  );
};

export default App;