import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, GitCommit, CheckSquare } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'Byte Code',
      role: 'Junior Data Analyst',
      duration: '3 Months (Internship)',
      location: 'Hyderabad, India',
      tech: ['Excel', 'Power BI', 'Tableau', 'SQL', 'Data Analytics'],
      responsibilities: [
        'Designed interactive Power BI operational dashboards to monitor company sales streams, reducing weekly manual report compile times by 10+ hours.',
        'Wrote optimized SQL relational query statements (window aggregates, subjoins) to extract targeted metrics from historical databases.',
        'Utilized Tableau to construct interactive visualization worksheets mapping customer retention rates and cohort distributions.',
        'Performed basic data cleaning and predictive metrics modeling inside Excel utilizing advanced macro integrations and pivot tables.'
      ]
    }
  ];

  return (
    <section id="timeline" className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono text-cyber-teal uppercase tracking-widest">// DEPLOYMENT BRANCHES</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
            Professional Experience Logs
          </h2>
          <div className="w-16 h-1 bg-cyber-teal rounded-full" />
        </div>

        {/* Git Branch Style Timeline */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
          {/* Glowing vertical timeline line overlay */}
          <div className="absolute top-0 bottom-0 left-[-2px] w-0.5 bg-gradient-to-b from-cyber-teal to-cyber-indigo shadow-glow-teal" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative"
            >
              {/* Commit Node Indicator */}
              <div className="absolute -left-[35px] md:-left-[51px] top-1.5 z-20">
                <div className="w-6 h-6 rounded-full bg-slate-900 dark:bg-slate-800 border-4 border-cyber-teal flex items-center justify-center shadow-lg animate-pulse-slow">
                  <GitCommit className="w-3 h-3 text-cyber-teal" />
                </div>
              </div>

              {/* Experience Card */}
              <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 relative bg-white border border-slate-200/50 dark:border-slate-800/40 glow-border-teal">
                
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/50 dark:border-slate-800/20">
                  <div className="flex flex-col">
                    <span className="text-xs font-mono text-cyber-teal uppercase tracking-widest flex items-center gap-1.5 mb-1">
                      <Briefcase className="w-3 h-3" /> PROFESSIONAL LOG
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-800 dark:text-white leading-tight">
                      {exp.role} <span className="text-cyber-teal font-normal font-sans text-lg">@ {exp.company}</span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/30 dark:border-slate-800/30">
                      <Calendar className="w-3.5 h-3.5" /> {exp.duration}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/30 dark:border-slate-800/30">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Job Duties / Achievements */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                    // CORE CONTRIBUTION METRICS
                  </h4>
                  <ul className="space-y-3.5">
                    {exp.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-cyber-teal mt-0.5 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applied Skills badges */}
                <div className="mt-6 pt-5 border-t border-slate-200/40 dark:border-slate-800/20">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2.5">// APPLIED MODULES</span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/30 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
