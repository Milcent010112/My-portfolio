import React from 'react';
import { Mail, Phone, Linkedin, MapPin, Github, Download, FileText, Eye } from 'lucide-react';
import { USER_INFO } from '../constants';
import { generatePDF, generateWord } from '../services/resumeGenerator';

interface ContactProps {
  onNavigateToResume: () => void;
}

const Contact: React.FC<ContactProps> = ({ onNavigateToResume }) => {
  return (
    <section id="contact" className="scroll-mt-24 py-20 bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-slate-400">
            Get in touch with Milcent Malatji.
          </p>
        </div>

        <div className="bg-background border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <a href={`mailto:${USER_INFO.email}`} className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Email</p>
                      <p className="font-medium">{USER_INFO.email}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-slate-300 group">
                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Phone</p>
                      <p className="font-medium">{USER_INFO.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-300 group">
                    <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Location</p>
                      <p className="font-medium">{USER_INFO.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4">Social Profiles</h3>
                <div className="flex gap-4">
                  <a 
                    href={USER_INFO.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-slate-800 hover:bg-[#0077b5] text-white rounded-lg flex items-center justify-center gap-2 transition-all font-medium border border-slate-700 hover:border-transparent"
                  >
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                  <a 
                    href={USER_INFO.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-slate-800 hover:bg-[#333] text-white rounded-lg flex items-center justify-center gap-2 transition-all font-medium border border-slate-700 hover:border-transparent"
                  >
                    <Github className="w-5 h-5 text-primary" /> GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Resume Download Section */}
            <div className="flex flex-col justify-center h-full space-y-6">
              
              <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
                 <h4 className="font-bold text-white mb-2">Resume</h4>
                 <p className="text-slate-400 text-sm mb-4">
                   Download my resume in your preferred format.
                 </p>
                 <div className="space-y-3">
                   <button 
                     onClick={generatePDF}
                     className="flex items-center justify-center gap-2 w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-colors text-sm cursor-pointer"
                   >
                     <Download className="w-4 h-4" /> Download PDF
                   </button>
                   <button 
                     onClick={generateWord}
                     className="flex items-center justify-center gap-2 w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold transition-colors border border-slate-600 text-sm cursor-pointer"
                   >
                     <FileText className="w-4 h-4" /> Download Word
                   </button>
                   <button 
                      onClick={onNavigateToResume}
                      className="flex items-center justify-center gap-2 w-full py-2 text-slate-400 hover:text-white transition-colors text-sm hover:underline"
                   >
                      <Eye className="w-4 h-4" /> View Resume Online
                   </button>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;