import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Cpu, 
  TrendingUp, 
  Database,
  Layers,
  X,
  Workflow,
  Sparkles,
  Play
} from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projectsData = [
    {
      id: 'cheque-verification',
      name: 'Bank Cheque Verification System',
      tag: 'AI & Deep Learning',
      category: 'ai',
      desc: 'An automated cheque verification system leveraging neural networks and image processing. Captures bank cheque details, validates user signatures, decodes handwritten digits, and performs security fraud checks in real time.',
      fullDesc: 'The Bank Cheque Verification System is an enterprise-grade AI automation application built to reduce processing latency and fraud risks. The system segments crucial elements of the cheque (account number, signature block, amount line) and executes multi-layered verification: signature authenticity via Siamese/SVM networks, amount transcription checking via PyTesseract, and currency validation checking via OpenCV Hough transforms.',
      tech: [
        'Python', 'Django', 'PyTorch', 'OpenCV', 
        'Scikit-learn', 'Pytesseract', 'SQLite/MySQL', 
        'CNN', 'SIFT', 'SVM'
      ],
      highlights: [
        'Automatic signature extraction & comparison with reference datasets using SIFT and SVM classifiers.',
        'Real-time recognition of handwritten numeric amounts with over 94% CNN accuracy.',
        'Seamless integration with a Django backend panel offering instant visual status indicators (PASS / WARN / FAIL).',
        'Image binarization & noise reduction pipelines to process low-resolution scanning artifacts.'
      ],
      pipeline: [
        { step: '01', title: 'Input Upload', desc: 'Cheque scanning or file capture through Django web portal.' },
        { step: '02', title: 'Image Binarization', desc: 'Noise filtering, rotation correction, and binarization using OpenCV.' },
        { step: '03', title: 'OCR Extraction', desc: 'Handwritten amount extraction using PyTesseract engines.' },
        { step: '04', title: 'AI Signature Check', desc: 'Signature classification using CNN and SIFT keypoint matching.' },
        { step: '05', title: 'System Validation', desc: 'Final evaluation report generated in real-time (PASS / FAIL).' }
      ],
      github: 'https://github.com/reddikasi',
      demo: '#',
      status: 'Ready to Deploy',
      color: 'from-cyber-teal to-cyber-indigo',
      glow: 'glow-border-teal'
    },
    {
      id: 'customer-analytics',
      name: 'E-Commerce Analytics Control Center',
      tag: 'Data Analytics',
      category: 'analytics',
      desc: 'An interactive operational dashboard built to model customer behavior, track sales pipelines, and identify demographic trends using advanced relational queries and BI integrations.',
      fullDesc: 'Designed to process millions of transaction records to assist executive decision-making. Implemented custom Star-Schema data warehouse models inside SQL, which feed directly into Power BI dashboards to present multi-dimensional analytics. Key models include Customer Lifetime Value (CLV), churn prediction models, and regional sales performance logs.',
      tech: ['SQL', 'Power BI', 'Tableau', 'Excel', 'Python', 'Pandas'],
      highlights: [
        'Star-schema relational database modeling with optimized index views for instant visual query rendering.',
        'Custom DAX calculations mapping customer retention ratios and churn trends.',
        'Automated ETL pipelines in Power Query, shortening regular report refreshing cycles by 40%.',
        'Sales cohort visualizations tracking year-over-year operational expansion.'
      ],
      pipeline: [
        { step: '01', title: 'SQL ETL', desc: 'Extracting and cleaning transactional tabular sets.' },
        { step: '02', title: 'Data Modeling', desc: 'Defining star-schema relationships and fact/dimension tables.' },
        { step: '03', title: 'DAX Calculations', desc: 'Writing complex measures for KPI tracking and customer cohorts.' },
        { step: '04', title: 'Visual Boarding', desc: 'Drafting high-contrast interactive graphs and filters.' }
      ],
      github: 'https://github.com/reddikasi',
      demo: '#',
      status: 'Operational',
      color: 'from-cyber-indigo to-cyber-rose',
      glow: 'glow-border-indigo'
    },
    {
      id: 'fastapi-data-broker',
      name: 'High-Speed Async Data Broker API',
      tag: 'Backend Core',
      category: 'backend',
      desc: 'A robust async backend service built to orchestrate high-throughput transactions, featuring structured validation pipelines and MongoDB object databases.',
      fullDesc: 'A mock enterprise microservice built using FastAPI. Provides secure JWT token validations, strict Pydantic model payloads, and robust database aggregation streams. Implements caching patterns to serve rapid visual statistics.',
      tech: ['FastAPI', 'Python', 'MongoDB', 'Docker', 'Git'],
      highlights: [
        'Asynchronous request handlers yielding rapid API response profiles.',
        'Secure token-based JWT credentials shielding core REST endpoints.',
        'Aggregated database queries inside MongoDB to retrieve analytics summaries.',
        'Full containerization with Docker configurations to secure deployment consistency.'
      ],
      pipeline: [
        { step: '01', title: 'REST Client', desc: 'Secure asynchronous request payload received.' },
        { step: '02', title: 'JSON Validation', desc: 'Pydantic schemas checking data integrity.' },
        { step: '03', title: 'NoSQL Fetch', desc: 'Querying indexed collections inside MongoDB.' },
        { step: '04', title: 'Secure Return', desc: 'Returning structured, serialized JSON records.' }
      ],
      github: 'https://github.com/reddikasi',
      demo: '#',
      status: 'Operational',
      color: 'from-cyber-emerald to-cyber-teal',
      glow: 'glow-border-emerald'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-cyber-indigo/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-cyber-teal uppercase tracking-widest">// SYSTEM DEPLOYMENTS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
              Projects & Production Systems
            </h2>
            <div className="w-16 h-1 bg-cyber-teal rounded-full" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {['all', 'ai', 'analytics', 'backend'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                id={`project-filter-${filter}`}
                className={`px-4 py-2 rounded-xl border transition-all ${
                  activeFilter === filter
                    ? 'bg-slate-900 border-slate-900 text-white dark:bg-slate-800 dark:border-slate-700 shadow-sm'
                    : 'bg-white border-slate-200/50 text-slate-600 dark:bg-obsidian-surface/30 dark:border-slate-800/40 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                }`}
              >
                {filter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`glass-panel rounded-3xl flex flex-col shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1.5 relative overflow-hidden bg-white border border-slate-200/50 dark:border-slate-800/40 ${project.glow}`}
            >
              {/* Header Accent Band */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />
              
              <div className="p-6 flex flex-col justify-between flex-1 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-3 text-[10px] font-mono">
                    <span className="text-cyber-teal font-semibold tracking-wider uppercase">{project.tag}</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border border-slate-200/20">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-800 dark:text-white group-hover:text-cyber-teal transition-colors duration-300">
                    {project.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map(t => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100/50 dark:bg-slate-800/20 text-slate-600 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100/50 dark:bg-slate-800/20 text-slate-400 border border-slate-200/20">
                      +{project.tech.length - 5} MORE
                    </span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200/40 dark:border-slate-800/20 text-xs font-mono">
                  <button
                    onClick={() => setSelectedProject(project)}
                    id={`btn-explore-${project.id}`}
                    className="text-cyber-teal font-bold hover:underline flex items-center gap-1"
                  >
                    <Workflow className="w-3.5 h-3.5" /> Explore Architecture
                  </button>
                  
                  <div className="flex items-center gap-2 ml-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      id={`project-git-${project.id}`}
                      aria-label="GitHub Repository Link"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Schematic Architecture Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 overflow-y-auto px-4 py-8 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="w-full max-w-4xl glass-panel rounded-3xl overflow-hidden shadow-2xl relative border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-surface max-h-[85vh] flex flex-col"
              >
                {/* Modal Title Header */}
                <div className="p-6 md:p-8 border-b border-slate-200/50 dark:border-slate-800/30 flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono text-cyber-teal uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 animate-pulse" /> SYSTEM LOGS: {selectedProject.tag.toUpperCase()}
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-tight">{selectedProject.name}</h3>
                  </div>
                  
                  <button
                    onClick={() => setSelectedProject(null)}
                    id="btn-close-modal"
                    aria-label="Close modal dialog"
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-8">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">// CAPABILITY MATRIX</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{selectedProject.fullDesc}</p>
                  </div>

                  {/* Pipelines Graphic Flow */}
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">// DATA FLOW SCHEMATIC</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                      {selectedProject.pipeline.map((p) => (
                        <div key={p.step} className="p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 flex flex-col gap-1.5">
                          <span className="text-[10px] font-mono text-cyber-teal font-bold">{p.step}</span>
                          <h5 className="text-xs font-bold text-slate-800 dark:text-white">{p.title}</h5>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">// FUNCTIONAL BENCHMARKS</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.highlights.map((h, index) => (
                        <li key={index} className="flex gap-2.5 items-start text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-mono">
                          <span className="text-cyber-teal font-bold flex-shrink-0">&gt;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies grid */}
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">// INTEGRATED MODULES</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map(t => (
                        <span key={t} className="text-[11px] font-mono px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/30 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/40">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 md:p-8 border-t border-slate-200/50 dark:border-slate-800/30 flex items-center justify-end gap-3 font-mono text-xs bg-slate-50/50 dark:bg-slate-900/10">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    id="modal-btn-github"
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-2 font-semibold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg> Repository
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Projects;
