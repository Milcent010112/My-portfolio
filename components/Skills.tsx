import React from 'react';
import { SKILLS } from '../constants';
import { Skill } from '../types';

const Skills: React.FC = () => {
  // Group skills by category
  const skillsByCategory = SKILLS.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  // Define order of categories to display
  const categoryOrder = ['AI/Data', 'Backend', 'Frontend', 'Tools', 'Certifications'];

  return (
    <section id="skills" className="scroll-mt-24 py-20 bg-surface/50 border-y border-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">AI/ML Technical Competencies</h2>
          <p className="text-slate-400 mb-12 text-lg">
            My technical toolkit is centered around building intelligent systems, ranging from Deep Learning architectures to production-grade AI integrations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categoryOrder.map((category) => (
              skillsByCategory[category] && (
                <div key={category} className="bg-background rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-colors">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    {category === 'AI/Data' && <span className="text-primary">✦</span>}
                    {category === 'Frontend' && <span className="text-secondary">✦</span>}
                    {category === 'Backend' && <span className="text-orange-400">✦</span>}
                    {category === 'Tools' && <span className="text-slate-400">✦</span>}
                    {category === 'Certifications' && <span className="text-emerald-400">✦</span>}
                    {category === 'AI/Data' ? 'AI/ML Core' : category} {category !== 'Certifications' ? 'Skills' : ''}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillsByCategory[category].map((skill) => (
                      <span 
                        key={skill.name} 
                        className="px-3 py-1.5 bg-slate-800 text-slate-200 rounded-lg text-sm font-medium border border-slate-700 hover:border-primary/50 transition-colors cursor-default"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;