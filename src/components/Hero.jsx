import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Award, Terminal } from 'lucide-react';

export default function Hero() {
  const titles = [
    "MCA Student @ Dr. AIT",
    "Java Full Stack Developer",
    "Problem Solver @ LeetCode"
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Dynamic typing animation effect
  useEffect(() => {
    let timer;
    const fullText = titles[titleIndex];

    if (isDeleting) {
      // Deleting character
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      // Typing character
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === fullText) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      // Move to next word
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  // Generate a mock resume PDF file for download
 // Download actual PDF resume
const handleDownloadResume = () => {
  const link = document.createElement('a');
  link.href = '/ResumeK.pdf';
  link.download = 'H_Kavana_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Dynamic Background Gradients */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-indigo-500/10 dark:bg-indigo-600/10 blur-3xl animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-cyan-500/10 dark:bg-cyan-600/10 blur-3xl animate-pulse-slow -z-10" style={{ animationDelay: '2s' }} />
      
      {/* Ambient background grid lines (cyberpunk style) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(129,140,248,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(129,140,248,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,rgba(129,140,248,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(129,140,248,0.04)_1px,transparent_1px)] -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Main Info (Left Column) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide animate-float">
              <Award size={14} className="animate-pulse" />
              <span>Actively Seeking Internships & Placements</span>
            </div>

            {/* Hello Header */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 dark:from-indigo-400 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent">H Kavana</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
              <p className="font-mono text-lg sm:text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                &gt; <span className="text-slate-900 dark:text-slate-100">{currentText}</span>
                <span className="w-1.5 h-5 ml-1 inline-block bg-indigo-600 dark:bg-indigo-400 animate-pulse align-middle" />
              </p>
            </div>

            {/* Elevator Pitch Tagline */}
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              I am an MCA student passionate about building highly scalable, reliable full-stack web applications. I thrive on solving complex computational challenges and optimizing user experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              
              {/* Contact Button */}
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-500 dark:to-cyan-500 hover:from-indigo-500 hover:to-cyan-500 dark:hover:from-indigo-600 dark:hover:to-cyan-600 shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/10 hover:shadow-xl hover:shadow-indigo-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
              >
                <span>Let's Connect</span>
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Resume Button */}
              <button
                onClick={handleDownloadResume}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-medium text-slate-800 dark:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
              >
                <Download size={18} className="mr-2" />
                <span>Download Resume</span>
              </button>

            </div>

            {/* Quick Contact Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
              
              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/h-kavana-118887368" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
                title="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>

              {/* GitHub */}
              <a 
                href="https://github.com/Kavana084/" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
                title="GitHub Profile"
              >
                <Github size={20} />
              </a>

              {/* LeetCode */}
              <a 
                href="https://leetcode.com/u/Kavana8403" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 font-bold font-mono text-sm transition-all duration-300"
                title="LeetCode Profile"
              >
                <span className="font-extrabold tracking-tighter">LC</span>
              </a>

              {/* Email */}
              <a 
                href="mailto:hkavana08@gmail.com"
                className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
                title="Email Me"
              >
                <Mail size={20} />
              </a>

            </div>

          </div>

          {/* Interactive Hero Tech Avatar (Right Column) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              
              {/* Outer Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500 to-cyan-500 blur-2xl opacity-20 dark:opacity-30 animate-pulse-slow" />
              
              {/* Rotating Border Card */}
              <div className="absolute inset-2 rounded-3xl bg-slate-100 dark:bg-slate-900 border-2 border-dashed border-indigo-500/20 dark:border-indigo-500/40 animate-spin-slow" />
              
              {/* Main Avatar Centerpiece */}
              <div className="absolute inset-6 rounded-3xl bg-gradient-to-tr from-indigo-950 to-slate-900 dark:from-slate-900 dark:to-slate-950 flex flex-col items-center justify-center p-8 border border-white/5 shadow-2xl text-center overflow-hidden animate-float">
                
                {/* Visual Avatar Graphic */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-500 p-1 mb-4 shadow-xl">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-white">
                    <Terminal size={40} className="text-cyan-400" />
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">H Kavana</h3>
                <p className="text-cyan-400 dark:text-cyan-400 font-mono text-xs mt-1">{"<Software_Engineer />"}</p>
                
                <div className="mt-4 grid grid-cols-2 gap-2 w-full text-center">
  <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] sm:text-xs font-medium text-slate-300">
    Java / Spring
  </div>

  <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] sm:text-xs font-medium text-slate-300">
    Hibernate / JDBC
  </div>

  <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] sm:text-xs font-medium text-slate-300">
    Servlets / JSP
  </div>

  <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] sm:text-xs font-medium text-slate-300">
    MySQL / REST APIs
  </div>
</div>

                {/* Cyber decorative overlays */}
                <span className="absolute top-2 left-2 text-[10px] font-mono text-slate-600 select-none">SYS: ONLINE</span>
                <span className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-600 select-none">LOC: BENGALURU</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
