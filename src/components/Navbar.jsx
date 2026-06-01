import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, Terminal, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Control Center', id: 'home' },
    { label: 'System Logs (About)', id: 'about' },
    { label: 'Skills Matrix', id: 'skills' },
    { label: 'AI Projects', id: 'projects' },
    { label: 'Career Branch', id: 'timeline' },
    { label: 'API Connection', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel px-4 md:px-6 py-2.5 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800/40">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 cursor-pointer font-mono font-bold tracking-tight text-slate-800 dark:text-white"
          id="nav-logo"
        >
          <div className="p-1.5 rounded-lg bg-cyber-teal/10 dark:bg-cyber-teal/20 text-cyber-teal border border-cyber-teal/20">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <span>RK_SYSTEMS <span className="text-cyber-teal text-xs animate-pulse">● v1.0</span></span>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden lg:flex items-center gap-1.5 font-mono text-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              id={`nav-link-${item.id}`}
              className={`relative px-4 py-2 rounded-xl transition-all duration-300 ${
                activeSection === item.id 
                  ? 'text-cyber-teal font-semibold' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
              }`}
            >
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-cyber-teal/5 dark:bg-cyber-teal/10 rounded-xl border border-cyber-teal/20 shadow-glow-teal pointer-events-none"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            id="theme-toggler"
            aria-label="Toggle theme mode"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 transition-all hover:text-slate-900 dark:hover:text-white shadow-sm"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" /> : <Moon className="w-4 h-4 text-indigo-500" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-toggler"
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 transition-all"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-4 right-4 z-40 glass-panel p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 shadow-2xl"
          >
            <div className="flex flex-col gap-1 font-mono text-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  id={`mobile-nav-link-${item.id}`}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-all ${
                    activeSection === item.id
                      ? 'bg-cyber-teal/10 text-cyber-teal border border-cyber-teal/20 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <span className="opacity-40 mr-1.5">&gt;</span> {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
