import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  Terminal, 
  Layout, 
  Server, 
  BarChart3, 
  Cloud, 
  Settings2,
  CheckCircle2,
  GitBranch
} from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      id: 'analytics',
      label: 'Data Analytics',
      desc: 'Information extraction, KPI modeling & reporting systems',
      icon: BarChart3,
      skills: [
        { name: 'Power BI', level: 90, desc: 'Interactive dashboards, DAX queries, ETL modeling' },
        { name: 'Tableau', level: 85, desc: 'Complex worksheets, data blending, visual stories' },
        { name: 'Excel (Advanced)', level: 88, desc: 'Pivot grids, VBA macros, regression modeling' },
        { name: 'SQL Analytics', level: 92, desc: 'Window aggregations, stored procedures, joins' },
        { name: 'Python (Pandas/NumPy)', level: 86, desc: 'Wrangling, visualization (Matplotlib/Seaborn)' },
      ]
    },
    {
      id: 'backend',
      label: 'Backend Dev',
      desc: 'Server design, API structure & data endpoints',
      icon: Server,
      skills: [
        { name: 'FastAPI', level: 88, desc: 'High-speed async microservices, Pydantic validations' },
        { name: 'Flask', level: 85, desc: 'REST interfaces, MVC structuring, blueprint routing' },
        { name: 'Django', level: 80, desc: 'Django ORM, MVC pattern, full-scale monolithic portals' },
        { name: 'API Integrations', level: 85, desc: 'OAuth token models, JSON schemas, webhook brokers' },
      ]
    },
    {
      id: 'database',
      label: 'Databases',
      desc: 'Relational & unstructured storage systems',
      icon: Database,
      skills: [
        { name: 'MySQL', level: 90, desc: 'Schema modeling, index optimization, query tuning' },
        { name: 'MongoDB', level: 82, desc: 'NoSQL collections, aggregation pipelines, gridFS' },
        { name: 'SQLite', level: 88, desc: 'In-app local db storage for lightweight programs' },
      ]
    },
    {
      id: 'languages',
      label: 'Languages & UI',
      desc: 'Programming cores & presentation structures',
      icon: Terminal,
      skills: [
        { name: 'Python Core', level: 92, desc: 'Object-oriented programming, data structures, scripts' },
        { name: 'SQL standard', level: 94, desc: 'Complex triggers, query structuring, subqueries' },
        { name: 'HTML & CSS', level: 88, desc: 'Semantic tags, styling control, responsive layout' },
        { name: 'JavaScript', level: 75, desc: 'ES6 mechanics, DOM hooks, interactive behaviors' },
      ]
    },
    {
      id: 'ops',
      label: 'Cloud & Tools',
      desc: 'Containerization, source trackers & operations',
      icon: Cloud,
      skills: [
        { name: 'Docker', level: 78, desc: 'Dockerfile configurations, image creation, multi-containers' },
        { name: 'Git', level: 88, desc: 'Rebasing, merge resolution, local branching' },
        { name: 'GitHub', level: 90, desc: 'PR reviews, action pipelines, system hosting' },
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState('analytics');
  const activeCategory = categories.find(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-cyber-indigo/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono text-cyber-indigo uppercase tracking-widest">// ARCHITECTURE ENGINE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
            Core Skills & Technology Matrix
          </h2>
          <div className="w-16 h-1 bg-cyber-indigo rounded-full" />
        </div>

        {/* Console Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation: Modules */}
          <div className="lg:col-span-4 flex flex-col gap-3 font-mono">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-2 mb-1">SELECT CORE MODULE</span>
            
            {categories.map((cat) => {
              const CatIcon = cat.icon;
              const isSelected = activeTab === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  id={`skill-tab-${cat.id}`}
                  className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 flex items-start gap-4 relative overflow-hidden group ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 dark:bg-slate-800/80 dark:border-slate-700/50 shadow-md text-white'
                      : 'bg-white border-slate-200/50 dark:bg-obsidian-surface/30 dark:border-slate-800/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                  }`}
                >
                  {/* Subtle active background glow */}
                  {isSelected && (
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-cyber-indigo/10 blur-xl -mr-6 -mt-6 pointer-events-none" />
                  )}

                  <div className={`p-2.5 rounded-xl border flex-shrink-0 transition-colors ${
                    isSelected
                      ? 'border-cyber-indigo bg-cyber-indigo/20 text-cyber-indigo'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                  }`}>
                    <CatIcon className="w-4 h-4" />
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className={`text-sm font-bold tracking-tight ${isSelected ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                      {cat.label}
                    </h3>
                    <p className={`text-[11px] leading-snug ${isSelected ? 'text-slate-400' : 'text-slate-400 dark:text-slate-500'}`}>
                      {cat.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Content: Active category specifications */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 md:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden"
              >
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-200/50 dark:border-slate-800/30 mb-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono text-cyber-indigo uppercase tracking-wider">ACTIVE MODULE TERMINAL</span>
                    <h3 className="text-xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                      {activeCategory.label} <span className="text-xs font-mono font-normal text-slate-400">(Proficiency Spectrum)</span>
                    </h3>
                  </div>
                  <div className="p-2 rounded-xl bg-cyber-indigo/10 text-cyber-indigo">
                    <Settings2 className="w-5 h-5 animate-spin-slow" />
                  </div>
                </div>

                {/* Skill Lists */}
                <div className="flex flex-col gap-6">
                  {activeCategory.skills.map((skill, index) => (
                    <div key={skill.name} className="flex flex-col gap-2">
                      <div className="flex justify-between items-baseline">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyber-indigo" />
                          <span className="text-sm font-bold text-slate-800 dark:text-white">{skill.name}</span>
                        </div>
                        <span className="text-xs font-mono text-cyber-indigo font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Bar indicator gauge */}
                      <div className="w-full bg-slate-100 dark:bg-slate-800/50 h-2.5 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-800/30">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-full bg-gradient-to-r from-cyber-indigo to-cyber-teal rounded-full"
                        />
                      </div>

                      {/* Brief description */}
                      <p className="text-xs text-slate-500 dark:text-slate-400 pl-6 leading-relaxed font-mono">
                        &gt; {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
