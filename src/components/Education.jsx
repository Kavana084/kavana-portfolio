import React from 'react';
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle } from 'lucide-react';

export default function Education() {
  const educationTimeline = [
    {
      institution: "Dr. Ambedkar Institute of Technology (Dr. AIT)",
      degree: "Master of Computer Applications (MCA)",
      period: "Ongoing",
      details: "An autonomous institution affiliated to Visvesvaraya Technological University (VTU), Bengaluru.",
      coursework: ["Data Structures & Algorithms", "Object-Oriented Programming (Java/Python)", "Relational Database Management Systems (SQL)", "Machine Learning Fundamentals", "Web Application Development", "Software Engineering Concepts"]
    }
  ];

  const certifications = [
    {
      title: "Java Full Stack Development",
      issuer: "Professional Technical Academy",
      details: "Comprehensive specialization covering Core Java, JDBC, Servlets, JSP, Hibernate, Spring Core, and Spring Boot."
    },
    {
  title: "AI/ML Intern",
  issuer: "ComedKares",
  details:
    "Developing an AI-powered public transport demand forecasting and service optimization system using Python, Pandas, NumPy, Scikit-learn, and TensorFlow. Implementing predictive modeling and resource optimization algorithms to improve transit service efficiency based on forecast outputs.",
  period: "April 2026 – Present"
}
  ];
  

  return (
    <section id="education" className="relative py-24">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wider font-mono">
            <GraduationCap size={12} />
            <span>04. EDUCATION & CERTIFICATIONS</span>
          </h2>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Academic & <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">Achievements</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Detailed view of my academic qualifications and technical specializations.
          </p>
        </div>

        {/* Double Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Education Timeline (Left 6-columns) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm">
                <GraduationCap size={22} />
              </div>
              <h4 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                Academic Journey
              </h4>
            </div>

            <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 space-y-12">
              {educationTimeline.map((item, index) => (
                <div key={index} className="relative pl-8 group">
                  
                  {/* Pulsing Timeline Node */}
                  <span className="absolute -left-3 top-1.5 w-6 h-6 rounded-full border-4 border-white dark:border-slate-950 bg-indigo-600 dark:bg-indigo-500 shadow-md group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </span>

                  {/* Card Panel */}
                  <div className="glass-panel p-6 rounded-2xl glow-card space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h5 className="font-display font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                          {item.degree}
                        </h5>
                        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                          {item.institution}
                        </p>
                      </div>
                      
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-mono self-start sm:self-center">
                        <Calendar size={12} className="mr-1.5" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.details}
                    </p>

                    {/* Coursework details */}
                    <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <h6 className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                        <BookOpen size={12} />
                        <span>Relevant Coursework & Core Interests</span>
                      </h6>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5">
                        {item.coursework.map((course, cIndex) => (
                          <div key={cIndex} className="flex items-center space-x-2">
                            <CheckCircle size={14} className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                            <span className="text-xs text-slate-600 dark:text-slate-400">{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Certifications (Right 6-columns) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 flex items-center justify-center text-cyan-600 dark:text-cyan-450 shadow-sm">
                <Award size={22} />
              </div>
              <h4 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                Technical Certifications
              </h4>
            </div>

            <div className="space-y-6">
              {certifications.map((item, index) => (
                <div 
                  key={index}
                  className="glass-panel p-6 rounded-2xl glow-card relative overflow-hidden border border-slate-200 dark:border-slate-850 flex items-start space-x-4"
                >
                  
                  {/* Badge visual indicator */}
                  <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900/50 shadow-inner flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <Award size={24} />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h5 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                        {item.title}
                      </h5>
                      <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest sm:text-right">
                        Verified
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
  <p className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
    ISSUER: {item.issuer.toUpperCase()}
  </p>

  {item.period && (
    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
      {item.period}
    </span>
  )}
</div>
                   

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                      {item.details}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
