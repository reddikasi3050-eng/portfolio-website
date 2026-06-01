import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, GitCommit, BookOpen, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      college: 'Miracle Educational Society Group Of Institutions',
      degree: 'B-Tech, Computer Science & Engineering',
      duration: '2022 - 2026',
      location: 'Vizianagaram / AP, India',
      cgpa: '7.6 / 10',
      courses: [
        'Data Structures & Algorithms (Python / C++)',
        'Database Management Systems (MySQL / SQL)',
        'Machine Learning & Deep Learning Essentials',
        'Object Oriented Programming',
        'Artificial Intelligence & Pattern Recognition'
      ],
      description: 'Acquired strong analytical foundations in core computing structures. Formulated numerous database schemas, trained simple machine learning regression models, and developed automated application pipelines as a CSE student.'
    }
  ];

  return (
    <section className="py-12 pb-24 px-4 md:px-8 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono text-cyber-indigo uppercase tracking-widest">// ACADEMIC PATH</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
            Academic Log Branches
          </h2>
          <div className="w-16 h-1 bg-cyber-indigo rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
          <div className="absolute top-0 bottom-0 left-[-2px] w-0.5 bg-gradient-to-b from-cyber-indigo to-cyber-emerald shadow-glow-indigo" />

          {educationData.map((edu, i) => (
            <motion.div
              key={edu.college}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative"
            >
              {/* Commit Dot */}
              <div className="absolute -left-[35px] md:-left-[51px] top-1.5 z-20">
                <div className="w-6 h-6 rounded-full bg-slate-900 dark:bg-slate-800 border-4 border-cyber-indigo flex items-center justify-center shadow-lg animate-pulse-slow">
                  <GitCommit className="w-3 h-3 text-cyber-indigo" />
                </div>
              </div>

              {/* Education Card */}
              <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 relative bg-white border border-slate-200/50 dark:border-slate-800/40 glow-border-indigo">
                
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/50 dark:border-slate-800/20">
                  <div className="flex flex-col">
                    <span className="text-xs font-mono text-cyber-indigo uppercase tracking-widest flex items-center gap-1.5 mb-1">
                      <GraduationCap className="w-3.5 h-3.5" /> ACADEMIC COMMIT
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-800 dark:text-white leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-cyber-indigo font-semibold font-mono text-sm mt-1">
                      {edu.college}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/30 dark:border-slate-800/30">
                      <Calendar className="w-3.5 h-3.5" /> {edu.duration}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200/30 dark:border-slate-800/30">
                      <MapPin className="w-3.5 h-3.5" /> {edu.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-350 mt-6 leading-relaxed">
                  {edu.description}
                </p>

                {/* Coursework details */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyber-indigo" /> // KEY SYSTEMS COMPLETED
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {edu.courses.map((course, idx) => (
                      <div key={idx} className="flex gap-2 items-center text-xs text-slate-600 dark:text-slate-400 font-mono">
                        <span className="text-cyber-indigo font-bold">&gt;</span>
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Grade Badge */}
                <div className="mt-6 pt-5 border-t border-slate-200/40 dark:border-slate-800/20 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">// PERFORMANCE CHECK</span>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyber-emerald/5 border border-cyber-emerald/20 text-cyber-emerald font-mono font-bold text-sm">
                    <Award className="w-4 h-4" />
                    <span>Grade: {edu.cgpa}</span>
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

export default Education;
