import React from 'react';
import { ArrowUp, Terminal, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950">
      
      {/* Back to Top Floating Trigger */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Logo & copyright */}
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white">
                <Terminal size={14} />
              </div>
              <span className="font-display font-extrabold text-sm tracking-tight text-slate-800 dark:text-slate-200">
                H.Kavana<span className="text-indigo-600 dark:text-indigo-400">()</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {currentYear} H Kavana. All rights reserved. Designed with React & Tailwind CSS.
            </p>
          </div>

          {/* Core Footer Link Details */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            
            <a 
              href="https://www.linkedin.com/in/h-kavana-118887368" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center space-x-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Linkedin size={14} />
              <span>LINKEDIN</span>
            </a>
            
            <a 
              href="https://github.com/Kavana084/" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center space-x-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Github size={14} />
              <span>GITHUB</span>
            </a>

            <a 
              href="https://leetcode.com/u/Kavana8403" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <span>LEETCODE</span>
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
}
