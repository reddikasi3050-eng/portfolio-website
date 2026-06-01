import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Cpu, 
  TrendingUp, 
  FileCheck, 
  GraduationCap, 
  Settings2,
  Calendar,
  Layers
} from 'lucide-react';

const DashboardHome = () => {
  const stats = [
    {
      label: "System Runtime",
      val: "3 Months",
      sub: "Junior Data Analyst @ Byte Code",
      icon: Calendar,
      color: "text-cyber-teal border-cyber-teal/20 bg-cyber-teal/5",
      glow: "glow-border-teal"
    },
    {
      label: "AI Core Projects",
      val: "01 Deployed",
      sub: "Deep Learning & OCR system",
      icon: Cpu,
      color: "text-cyber-indigo border-cyber-indigo/20 bg-cyber-indigo/5",
      glow: "glow-border-indigo"
    },
    {
      label: "System Integrity",
      val: "7.6 CGPA",
      sub: "CSE B-Tech @ MESGI",
      icon: GraduationCap,
      color: "text-cyber-emerald border-cyber-emerald/20 bg-cyber-emerald/5",
      glow: "glow-border-emerald"
    },
    {
      label: "Active Stack Module",
      val: "20+ Techs",
      sub: "Data, Analytics & Full-Stack Core",
      icon: Layers,
      color: "text-amber-500 border-amber-500/20 bg-amber-500/5",
      glow: "glow-border-teal"
    }
  ];

  return (
    <section id="home" className="min-h-screen pt-24 md:pt-32 pb-16 px-4 md:px-8 relative flex items-center justify-center overflow-hidden">
      {/* Absolute backgrounds */}
      <div className="absolute inset-0 dot-grid pointer-events-none z-0" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyber-teal/10 blur-3xl dark:bg-cyber-teal/5 pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-cyber-indigo/10 blur-3xl dark:bg-cyber-indigo/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-8 md:gap-12">
        {/* Main Console Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Panel 1: Profile & Credentials Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-3xl flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            {/* Corner visual indicators */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-teal" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-teal" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-teal" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-teal" />
            
            <div className="flex flex-col gap-6">
              {/* Profile details */}
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                {/* Visual Avatar / Shell */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyber-indigo to-cyber-teal flex items-center justify-center text-white font-mono text-3xl font-bold shadow-lg border border-white/20">
                    RK
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyber-emerald border-4 border-white dark:border-obsidian-surface flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyber-teal/10 text-cyber-teal border border-cyber-teal/20 w-fit mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-teal animate-pulse" /> OPERATIONAL PROFILE
                  </div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight">
                    Reddi Kasi
                  </h1>
                  <p className="text-lg md:text-xl font-mono text-cyber-teal mt-1 font-semibold">
                    Data Analyst | AI Full Stack Developer
                  </p>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed text-sm md:text-base">
                Building bridge infrastructure between deep data insights and intelligent full-stack systems. Specialized in Python ecosystems, interactive dashboards, deep learning workflows, and scalable backend services. Dedicated to converting unstructured datasets into strategic business decisions.
              </p>

              {/* Location, Contact info details */}
              <div className="flex flex-wrap gap-4 text-xs md:text-sm font-mono text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/50">
                  <MapPin className="w-3.5 h-3.5 text-cyber-teal" />
                  <span>Hyderabad, India</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/50">
                  <Mail className="w-3.5 h-3.5 text-cyber-indigo" />
                  <span>reddikasi3050@gmail.com</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/50">
                  <Phone className="w-3.5 h-3.5 text-cyber-emerald" />
                  <span>+91 8978305052</span>
                </div>
              </div>
            </div>

            {/* Quick Actions / Resume */}
            <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/30">
              <a 
                href="mailto:reddikasi3050@gmail.com"
                id="cta-email"
                className="px-5 py-2.5 rounded-xl text-sm font-mono font-bold bg-gradient-to-r from-cyber-teal to-cyber-indigo hover:from-cyber-indigo hover:to-cyber-teal text-white shadow-lg shadow-cyber-teal/10 hover:shadow-cyber-teal/20 transition-all flex items-center gap-2 border border-white/10"
              >
                <Mail className="w-4 h-4" />
                Initialize Connection
              </a>
              <button 
                onClick={() => {
                  alert('Opening Resume Console - Reddi Kasi Resume Link goes here!');
                }}
                id="cta-resume"
                className="px-5 py-2.5 rounded-xl text-sm font-mono font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-200 transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Download CV
              </button>
              
              <div className="flex items-center gap-2 ml-auto">
                <a 
                  href="https://www.linkedin.com/in/kasi-reddi-62860b412" 
                  target="_blank" 
                  rel="noreferrer"
                  id="social-linkedin"
                  aria-label="LinkedIn Profile Link"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyber-indigo transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a 
                  href="https://github.com/reddikasi" 
                  target="_blank" 
                  rel="noreferrer"
                  id="social-github"
                  aria-label="GitHub Profile Link"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyber-teal transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Panel 2: Live Activity Feed (Terminal Style) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 rounded-3xl flex flex-col justify-between shadow-xl scanline border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden bg-slate-950 text-slate-200 font-mono text-xs"
          >
            {/* Terminal bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 text-[10px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 font-semibold">syslog_listener.log</span>
              </div>
              <span>PORT: 8080</span>
            </div>

            <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto max-h-60 pr-2">
              <p className="text-slate-500">[2026-05-29 01:10:44] <span className="text-cyber-teal">[BOOT]</span> Initializing core processor modules...</p>
              <p className="text-slate-500">[2026-05-29 01:10:44] <span className="text-cyber-teal">[LOAD]</span> Data Analytics Engine: Power BI & Python Loaded.</p>
              <p className="text-slate-500">[2026-05-29 01:10:45] <span className="text-cyber-indigo">[LOAD]</span> AI Full Stack Modules: PyTorch, CNN & FastAPI ready.</p>
              <p className="text-slate-500">[2026-05-29 01:10:45] <span className="text-cyber-emerald">[SUCCESS]</span> Sig-Verification Deep Learning System running smoothly.</p>
              <p className="text-slate-500">[2026-05-29 01:10:46] <span className="text-cyber-teal">[INFO]</span> Connecting to Byte Code database loggers...</p>
              <p className="text-slate-500">[2026-05-29 01:10:46] <span className="text-cyber-teal">[SYNC]</span> Junior Data Analyst status initialized.</p>
              <p className="text-emerald-400 font-semibold animate-pulse">&gt; STATUS: SYSTEMS FULLY OPERATIONAL</p>
            </div>

            {/* Performance Graphic Widget */}
            <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>DATABASE CAPACITY</span>
                <span className="text-cyber-teal">87% COMPLETED</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '87%' }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="bg-gradient-to-r from-cyber-teal to-cyber-indigo h-full"
                />
              </div>
              
              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                <span>AI INFERENCE STACK</span>
                <span className="text-cyber-indigo">76% PROFICIENCY</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '76%' }}
                  transition={{ duration: 1.5, delay: 0.7 }}
                  className="bg-gradient-to-r from-cyber-indigo to-cyber-rose h-full"
                />
              </div>
            </div>

          </motion.div>
        </div>

        {/* Dashboard Grid KPI Widget Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`glass-panel p-5 rounded-2xl flex flex-col justify-between hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 bg-white border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden`}
              >
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800/10 -mr-8 -mt-8 -z-10 group-hover:scale-110 transition-transform`} />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</span>
                  <div className={`p-2 rounded-xl border ${stat.color} transition-colors`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="mt-4">
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white group-hover:text-cyber-teal transition-colors">
                    {stat.val}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">{stat.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DashboardHome;
