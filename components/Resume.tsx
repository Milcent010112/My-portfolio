import React from 'react';
import { Download, ArrowLeft, FileText, ExternalLink } from 'lucide-react';
import { USER_INFO, SKILLS, PROJECTS, EXPERIENCE, EDUCATION, LANGUAGES } from '../constants';
import { generatePDF, generateWord } from '../services/resumeGenerator';

interface ResumeProps {
  onBack?: () => void;
}

const Resume: React.FC<ResumeProps> = ({ onBack }) => {
  return (
    <section id="resume-page" className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 no-print">
          <div className="flex items-center gap-4">
            {onBack && (
              <button 
                onClick={onBack}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </button>
            )}
            <h2 className="text-2xl font-bold text-white">My Resume</h2>
          </div>

          <div className="flex flex-wrap gap-3">
             <button 
              onClick={generatePDF}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors text-sm font-medium cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button 
              onClick={generateWord}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700 text-sm font-medium cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Download Word
            </button>
          </div>
        </div>

        {/* Resume Paper - Single Column Layout for ATS */}
        <div className="bg-white text-slate-900 p-8 md:p-12 rounded-sm shadow-2xl relative overflow-hidden print:shadow-none print:p-0 print:w-full font-sans">
          
          {/* Header */}
          <div className="text-center border-b-2 border-slate-900 pb-6 mb-6">
            <h1 className="text-4xl font-bold uppercase tracking-wide mb-2">{USER_INFO.name}</h1>
            <p className="text-xl font-semibold text-slate-800 mb-3">{USER_INFO.title}</p>
            
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-700">
              <span className="flex items-center gap-1">{USER_INFO.phone}</span>
              <span className="hidden sm:inline">|</span>
              <span className="flex items-center gap-1">{USER_INFO.email}</span>
              <span className="hidden sm:inline">|</span>
              <span className="flex items-center gap-1">{USER_INFO.location}</span>
              <span className="hidden sm:inline">|</span>
              <a href={USER_INFO.linkedin} className="hover:underline flex items-center gap-1">LinkedIn Profile</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-6">
            <h3 className="uppercase text-sm font-bold border-b border-slate-300 mb-3 pb-1">Professional Summary</h3>
            <p className="text-sm leading-relaxed text-justify whitespace-pre-wrap">
              {USER_INFO.bio}
            </p>
          </div>

          {/* Technical Skills - Moved up for ATS Parsing */}
          <div className="mb-6">
            <h3 className="uppercase text-sm font-bold border-b border-slate-300 mb-3 pb-1">Technical Skills</h3>
            <div className="text-sm leading-relaxed">
              <p><span className="font-bold">Languages & Frameworks:</span> {SKILLS.filter(s => ['Frontend', 'Backend'].includes(s.category)).map(s => s.name).join(', ')}</p>
              <p className="mt-1"><span className="font-bold">AI & Data Engineering:</span> {SKILLS.filter(s => s.category === 'AI/Data').map(s => s.name).join(', ')}</p>
              <p className="mt-1"><span className="font-bold">Tools & Platforms:</span> {SKILLS.filter(s => s.category === 'Tools').map(s => s.name).join(', ')}</p>
              <p className="mt-1"><span className="font-bold">Certifications:</span> {SKILLS.filter(s => s.category === 'Certifications').map(s => s.name).join(', ')}</p>
              <p className="mt-1"><span className="font-bold">Spoken Languages:</span> {LANGUAGES.join(', ')}</p>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-6">
            <h3 className="uppercase text-sm font-bold border-b border-slate-300 mb-4 pb-1">Professional Experience</h3>
            <div className="space-y-6">
              {EXPERIENCE.map((job, index) => (
                <div key={index} className="print-break-inside-avoid">
                  <div className="flex flex-col sm:flex-row justify-between items-baseline mb-1">
                    <h4 className="font-bold text-base">{job.role}</h4>
                    <span className="text-sm font-medium text-slate-600">{job.period}</span>
                  </div>
                  <div className="text-sm font-semibold mb-2">{job.company}, {job.location}</div>
                  <ul className="list-disc list-outside ml-5 text-sm space-y-1 text-slate-800">
                    {job.description.map((desc, i) => (
                      <li key={i} className="pl-1">{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mb-6">
             <h3 className="uppercase text-sm font-bold border-b border-slate-300 mb-4 pb-1">Key Projects</h3>
             <div className="space-y-5">
                {PROJECTS.map(proj => (
                    <div key={proj.id} className="print-break-inside-avoid">
                        <div className="flex justify-between items-baseline mb-1">
                            <h4 className="font-bold text-base">{proj.title}</h4>
                        </div>
                        <p className="text-sm mb-1">{proj.description}</p>
                        <p className="text-xs text-slate-600">
                            <span className="font-semibold">Technologies:</span> {proj.tags.join(', ')}
                        </p>
                    </div>
                ))}
             </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h3 className="uppercase text-sm font-bold border-b border-slate-300 mb-4 pb-1">Education</h3>
            <div className="space-y-4">
              {EDUCATION.map((edu, index) => (
                <div key={index} className="print-break-inside-avoid">
                  <div className="flex flex-col sm:flex-row justify-between items-baseline mb-1">
                    <h4 className="font-bold text-sm">{edu.institution}</h4>
                    <span className="text-sm text-slate-600">{edu.period}</span>
                  </div>
                  <div className="text-sm font-medium italic mb-1">{edu.degree}</div>
                  <p className="text-xs text-slate-600">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Online Presence Link */}
          <div className="pt-6 border-t border-slate-200 text-center">
             <p className="text-xs text-slate-500 mb-2 uppercase font-bold">Online Portfolio & Repositories</p>
             <a 
                href="https://github.com/Milcent010112?tab=repositories" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline text-sm font-medium flex items-center justify-center gap-1"
              >
                github.com/Milcent010112/repositories <ExternalLink className="w-3 h-3" />
             </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Resume;