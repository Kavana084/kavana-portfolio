import React from 'react';
import { User, Code2, Zap, Database, Users } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <Code2 className="text-indigo-600 dark:text-indigo-400" size={24} />,
      title: "Full-Stack Development",
      description: "Building robust frontend & backend services using modern systems like Java, Spring Boot, and Hibernate."
    },
    {
      icon: <Database className="text-cyan-600 dark:text-cyan-400" size={24} />,
      title: "Database & SQL",
      description: "Designing efficient relational database schemas, writing complex SQL queries, and ensuring data integrity."
    },
    {
      icon: <Zap className="text-amber-500 dark:text-amber-400" size={24} />,
      title: "Quick Learner & Adaptable",
      description: "Thriving on rapid skill absorption and staying current with evolving tech stacks and frameworks."
    },
    {
      icon: <Users className="text-emerald-600 dark:text-emerald-400" size={24} />,
      title: "Team Collaboration",
      description: "Experienced in collaborative project builds, agile processes, version control, and pair programming."
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-slate-100/50 dark:bg-slate-900/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wider font-mono">
            <User size={12} />
            <span>01. ABOUT ME</span>
          </h2>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Who is <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">H Kavana</span>?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Get to know the student, full stack developer, and intelligence systems engineer.
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Biography (Left 7-columns) */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300">
            <h4 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
              An aspiring Software Engineer with an academic background in Computer Applications and a drive for robust software architectures.
            </h4>
            
            <p className="text-sm sm:text-base leading-relaxed">
              I am currently pursuing my <strong>Master of Computer Applications (MCA)</strong> at <strong>Dr. Ambedkar Institute of Technology</strong> in Bengaluru. Through my coursework, practice, and personal projects, I have developed a strong foundation in core computer science concepts, object-oriented programming, data structures, and algorithms.
            </p>

            <p className="text-sm sm:text-base leading-relaxed">
              My true passion lies in building robust, enterprise-grade software solutions. Whether I am writing backend logic in <strong>Java and Spring Boot</strong> or crafting responsive frontends with <strong>HTML, CSS, and JavaScript</strong>, I strive for writing clean, readable, and highly optimized code.
            </p>

            <p className="text-sm sm:text-base leading-relaxed">
              I love problem-solving and regularly practice competitive programming challenges on <strong>LeetCode</strong>. As a quick learner, I adapt to new project setups instantly, bring healthy team-spirited energy, and excel in fast-paced software environments.
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <span className="block font-display font-black text-2xl sm:text-3xl text-indigo-600 dark:text-indigo-400">6+</span>
                <span className="block text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">GitHub Projects</span>
              </div>
              <div className="space-y-1">
                <span className="block font-display font-black text-2xl sm:text-3xl text-indigo-600 dark:text-indigo-400">MCA</span>
                <span className="block text-[10px] sm:text-xs font-medium text-slate-500 uppercase tracking-wider">Dr. AIT Bengaluru</span>
              </div>
            </div>

          </div>

          {/* Interactive Core Cards (Right 5-columns) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <div 
                key={index} 
                className="glass-panel p-6 rounded-2xl glow-card space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900/50 shadow-inner flex items-center justify-center">
                  {card.icon}
                </div>
                <h5 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">{card.title}</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
