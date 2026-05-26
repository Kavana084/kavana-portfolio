import React, { useState } from 'react';
import { Cpu, Terminal, Database, Globe, Code2, GitBranch } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const skillCategories = [
    { id: 'all', label: 'All Tech' },
    { id: 'languages', label: 'Languages & DB' },
    { id: 'frameworks', label: 'Backend & Frameworks' },
    { id: 'frontend-tools', label: 'Frontend & Tools' }
  ];

  const skillsData = [
    // Languages & DB
    { name: "Java", level: 90, category: "languages", icon: <Terminal className="text-orange-500" /> },
    { name: "SQL", level: 80, category: "languages", icon: <Database className="text-cyan-500" /> },
    { name: "JavaScript", level: 75, category: "languages", icon: <Terminal className="text-yellow-500" /> },
    
    // Frameworks
    { name: "Spring", level: 75, category: "frameworks", icon: <Code2 className="text-green-500" /> },
    { name: "Hibernate", level: 75, category: "frameworks", icon: <Database className="text-indigo-400" /> },
    
    // Frontend & Tools
    { name: "HTML", level: 90, category: "frontend-tools", icon: <Globe className="text-orange-600" /> },
    { name: "CSS", level: 85, category: "frontend-tools", icon: <Globe className="text-indigo-500" /> },
  ];

  const filteredSkills = activeTab === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="relative py-24">
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wider font-mono">
            <Cpu size={12} />
            <span>02. MY SKILLS</span>
          </h2>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Technical <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">Arsenal</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Languages, database engines, frameworks, and utility systems I work with.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === category.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white hover:bg-slate-100 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill, index) => (
            <div 
              key={index} 
              className="glass-panel p-6 rounded-2xl glow-card space-y-4"
            >
              {/* Skill Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900/50 shadow-inner flex items-center justify-center">
                    {skill.icon}
                  </div>
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 rounded-md">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Indicator */}
              <div className="space-y-1">
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-500 dark:to-cyan-400 transition-all duration-1000 ease-out" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                
                {/* Micro Level Indicators */}
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-mono">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
