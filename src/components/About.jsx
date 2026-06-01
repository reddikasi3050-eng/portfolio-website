import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Eye, BrainCircuit, Landmark, Calendar, Award } from 'lucide-react';

const About = () => {
  const directives = [
    {
      title: "Data Intelligence",
      desc: "Transforming unstructured datastreams into highly interactive Power BI and Tableau dashboards to drive system strategies.",
      icon: Eye,
      color: "text-cyber-teal bg-cyber-teal/5 border-cyber-teal/20"
    },
    {
      title: "AI Integrations",
      desc: "Architecting convolutional networks and digital OCR mechanisms to automate standard workflows (e.g., automated cheque verifications).",
      icon: BrainCircuit,
      color: "text-cyber-indigo bg-cyber-indigo/5 border-cyber-indigo/20"
    },
    {
      title: "Robust Backends",
      desc: "Structuring lightning-fast server engines in Python utilizing Flask, Django, or FastAPI linked with robust databases.",
      icon: Cpu,
      color: "text-cyber-emerald bg-cyber-emerald/5 border-cyber-emerald/20"
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-40" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        {/* Header Title */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono text-cyber-teal uppercase tracking-widest">// SYSTEM OVERVIEW</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
            System Logs & Career Objectives
          </h2>
          <div className="w-16 h-1 bg-cyber-teal rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          
          {/* Column 1: Core Bio Console */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass-panel p-6 md:p-8 rounded-3xl flex flex-col justify-between shadow-md"
          >
            <div className="flex flex-col gap-6">
              <h3 className="text-xl font-bold font-mono text-slate-800 dark:text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyber-teal" /> developer_philosophy.sh
              </h3>
              
              <div className="text-slate-600 dark:text-slate-300 space-y-4 leading-relaxed text-sm md:text-base">
                <p>
                  As an aspiring B-Tech Computer Science Engineer, I am driven by the thrill of discovering valuable patterns within massive databases. I believe data without intelligent action is incomplete, which is why I focused my efforts on becoming a <strong>Data Analyst & AI Full Stack Developer</strong>.
                </p>
                <p>
                  My goal is to construct robust, data-first platforms that don't just display static analytics, but actively run AI model predictions to solve immediate pain points. Whether it's training convolutional neural networks (CNNs) for image detection, automating document reading using PyTesseract, or orchestrating responsive dashboard charts, I approach every challenge with optimization in mind.
                </p>
                <p>
                  I am highly passionate about deep learning framework optimizations, building API controllers in FastAPI/Flask, and structuring relational/NoSQL schemas to serve as high-performance database foundations.
                </p>
              </div>
            </div>

            {/* Micro-metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-200/50 dark:border-slate-800/30 pt-6 mt-8">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400">CGPA</span>
                <span className="text-xl font-extrabold text-cyber-teal font-mono">7.6 / 10</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400">EXP LOG</span>
                <span className="text-xl font-extrabold text-cyber-indigo font-mono">Byte Code</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400">BATCH YEAR</span>
                <span className="text-xl font-extrabold text-cyber-emerald font-mono">2022-2026</span>
              </div>
            </div>
          </motion.div>

          {/* Column 2: System Spec Widgets */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Spec 1: Academics Block */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden flex-1 flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 text-slate-400">
                <Landmark className="w-24 h-24" />
              </div>
              
              <div>
                <span className="text-[10px] font-mono text-cyber-teal uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-teal" /> ACADEMIC HEADQUARTERS
                </span>
                <h4 className="text-lg font-bold text-slate-800 dark:text-white">B-Tech, Computer Science & Engineering</h4>
                <p className="text-sm font-semibold text-cyber-teal mt-1 font-mono">Miracle Educational Society Group Of Institutions</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 font-mono mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/20">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> 2022 - 2026</span>
                <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-amber-500" /> Grade: 7.6 CGPA</span>
              </div>
            </div>

            {/* Spec 2: Core Directives List */}
            <div className="flex flex-col gap-4">
              {directives.map((dir) => {
                const DirIcon = dir.icon;
                return (
                  <div 
                    key={dir.title}
                    className="glass-panel p-4.5 rounded-2xl flex gap-4 hover:shadow-md transition-all duration-300 bg-white"
                  >
                    <div className={`p-3 rounded-xl border ${dir.color} h-fit flex-shrink-0`}>
                      <DirIcon className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white">{dir.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{dir.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
