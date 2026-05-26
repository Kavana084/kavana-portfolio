import React, { useState } from 'react';
import { FolderGit2, Github, ExternalLink, Filter, Laptop, Server, Cpu } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'java', label: 'Java / Full Stack' },
    { id: 'ai-ml', label: 'AI / ML Systems' }
  ];

  const projectsData = [
    {
      title: "AI-Driven Dynamic Forecasting & Transit Optimization",
      category: "ai-ml",
      description: "A state-of-the-art smart public transport scheduler that predicts passenger demand using LSTM networks. Employs Deep Reinforcement Learning (DRL) and Mixed Integer Linear Programming (MILP) to optimize bus scheduling, route planning, and resource allocation in real-time.",
      tech: ["LSTM", "DRL", "MILP", "FastAPI", "Python", "Docker"],
      github: "https://github.com/Kavana084/Dynamic-Demand-Forecasting-and-Service-Optimization-for-Public-Transport",
      demo: "#",
      gradient: "from-purple-600 via-indigo-600 to-cyan-500",
      featured: true
    },
    {
      title: "QuickBite – Online Food Ordering Platform",
      category: "java",
      description: "A fast, seamless food delivery web application developed with Java backend architectures. Customers can browse dynamic menus, place customized orders, manage virtual carts, and make simulated secure checkouts.",
      tech: ["Java", "Servlets", "JSP", "JDBC", "MySQL", "Bootstrap"],
      github: "https://github.com/Kavana084/QuickBite-Online-Food-Delivary-System",
      demo: "#",
      gradient: "from-orange-500 to-red-600",
      featured: false
    },
    {
      title: "Swing-based Java Tic Tac Toe",
      category: "java",
      description: "An offline desktop board game developed with core Java algorithms. Utilizes Swing API for graphics, implements Minimax AI rules for the computer opponent, and tracks matches history.",
      tech: ["Java", "Swing", "AWT", "OOPs Design"],
      github: "https://github.com/Kavana084/TicTacToe-",
      demo: "#",
      gradient: "from-pink-500 to-indigo-500",
      featured: false
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(proj => proj.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-slate-100/50 dark:bg-slate-900/20">
      
      {/* Background blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wider font-mono">
            <FolderGit2 size={12} />
            <span>03. PROJECTS</span>
          </h2>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            My Built <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">Creations</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Hover over cards to see glowing effects and links to source code repositories.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center space-x-2 transition-all duration-300 ${
                filter === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white hover:bg-slate-100 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className={`glass-panel rounded-2xl flex flex-col justify-between overflow-hidden glow-card relative border border-slate-200 dark:border-slate-850 h-full ${
                project.featured ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-6' : ''
              }`}
            >
              
              {/* Image Graphic / Gradient Cover */}
              <div className={`relative h-48 bg-gradient-to-tr ${project.gradient} ${
                project.featured ? 'lg:col-span-5 lg:h-full min-h-[220px]' : ''
              } flex items-center justify-center overflow-hidden`}>
                
                {/* Visual patterns inside the graphic */}
                <div className="absolute inset-0 bg-white/5 dark:bg-black/10 backdrop-blur-[1px]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,black/40)]" />
                
                <div className="z-10 flex flex-col items-center justify-center text-center p-6 text-white space-y-2">
                  {project.category === 'ai-ml' ? <Cpu size={48} className="animate-float" /> : <Laptop size={48} className="animate-float" />}
                  <span className="text-xs font-mono font-bold tracking-widest bg-white/20 px-3 py-1 rounded-full uppercase">
                    {project.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Ambient dynamic shadow overlay */}
                <div className="absolute bottom-2 left-2 text-[9px] font-mono text-white/50">SYS: ACTIVE</div>
              </div>

              {/* Card Body Details */}
              <div className={`p-6 flex-1 flex flex-col justify-between ${
                project.featured ? 'lg:col-span-7' : ''
              }`}>
                
                <div className="space-y-4">
                  {/* Title & Featured Indicator */}
                  <div className="flex items-start justify-between">
                    <h4 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h4>
                    {project.featured && (
                      <span className="text-[10px] font-mono font-extrabold text-indigo-700 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-950/50 px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((badge, bIndex) => (
                      <span 
                        key={bIndex} 
                        className="text-[10px] font-mono font-semibold text-slate-600 bg-slate-100 dark:text-slate-300 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 px-2 py-1 rounded-md"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Controls & Links */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    STATUS: REPO_READY
                  </span>

                  <div className="flex items-center space-x-3">
                    
                    {/* GitHub Link */}
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer"
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github size={18} />
                    </a>

                    {/* Demo/Info Link */}
                    <a 
                      href={project.demo}
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>

                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
