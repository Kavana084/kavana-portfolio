import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clipboard, Copy, Github, Linkedin, Award } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');

  const emailVal = "hkavana08@gmail.com";
  const phoneVal = "+91 7348903883";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailVal);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneVal);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError('Please fill in all inputs before sending.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    // Success Simulation
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-100/50 dark:bg-slate-900/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wider font-mono">
            <Mail size={12} />
            <span>05. CONTACT ME</span>
          </h2>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Get In <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Have a placement opportunity, a project idea, or just want to say hi? Write to me!
          </p>
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Quick Connect details (Left Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h4 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                Let's discuss how I can bring value to your engineering team.
              </h4>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                I am highly responsive to emails and professional portals. Feel free to copy my credentials directly or use the contact form.
              </p>
            </div>

            {/* Quick credentials cards */}
            <div className="space-y-4">
              
              {/* Email Copier Card */}
              <div className="glass-panel p-4 rounded-xl flex items-center justify-between border border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">Email Address</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 select-all">{emailVal}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  title="Copy to clipboard"
                >
                  {copiedEmail ? <CheckCircle2 size={16} className="text-green-500 animate-bounce" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Copier Card */}
              <div className="glass-panel p-4 rounded-xl flex items-center justify-between border border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">Phone Number</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 select-all">{phoneVal}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  title="Copy to clipboard"
                >
                  {copiedPhone ? <CheckCircle2 size={16} className="text-green-500 animate-bounce" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="glass-panel p-4 rounded-xl flex items-center border border-slate-200 dark:border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-3.5 flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">Current Location</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">Bengaluru, Karnataka, India</span>
                </div>
              </div>

            </div>

            {/* Social details bottom banner */}
            <div className="flex items-center space-x-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              <a 
                href="https://www.linkedin.com/in/h-kavana-118887368" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 hover:border-indigo-500 text-slate-500 hover:text-indigo-600 flex items-center justify-center transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://github.com/Kavana084/" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 hover:border-indigo-500 text-slate-500 hover:text-indigo-600 flex items-center justify-center transition-all duration-300"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://leetcode.com/u/Kavana8403" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 hover:border-indigo-500 text-slate-500 hover:text-indigo-600 flex items-center justify-center transition-all duration-300 font-bold font-mono text-xs"
              >
                LC
              </a>
            </div>

          </div>

          {/* Dynamic Connection Form (Right Column) */}
          <div className="lg:col-span-7 flex">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-850 flex-1 flex flex-col justify-between relative overflow-hidden">
              
              {/* Form header */}
              <div className="mb-6">
                <h4 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  Send a Direct Message
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Fill in all fields and submit your message instantly.
                </p>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="space-y-4 flex-1">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">Your Name</label>
                  <input
                    id="form-name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="form-message" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">Message</label>
                  <textarea
                    id="form-message"
                    rows={4}
                    placeholder="Describe your project, team opportunity, or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Validation alert */}
                {validationError && (
                  <p className="text-xs text-red-500 font-semibold font-mono tracking-wide">
                    ⚠ {validationError}
                  </p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-medium text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-md shadow-indigo-500/10 hover:shadow-lg hover:shadow-indigo-500/20 hover:-translate-y-0.5 active:translate-y-0 transform transition-all duration-300 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send size={16} className="ml-2" />
                </button>

              </form>

              {/* SUCCESS POPUP SCREEN */}
              {formSubmitted && (
                <div className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 text-center animate-fade-in transition-all">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-4 shadow-md shadow-green-500/10">
                    <CheckCircle2 size={36} className="animate-bounce" />
                  </div>
                  <h5 className="font-display font-extrabold text-xl text-slate-900 dark:text-white leading-tight">
                    Message Sent Successfully!
                  </h5>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-sm leading-relaxed">
                    Thank you for reaching out, H Kavana will receive your inquiry and respond to your email as soon as possible.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
