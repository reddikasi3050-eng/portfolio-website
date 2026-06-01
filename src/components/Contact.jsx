import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Terminal, 
  Database, 
  Settings, 
  HelpCircle,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      alert("System API: Message payload transmitted successfully! Reddi Kasi will contact you shortly.");
    }, 1500);
  };

  const copyJSON = () => {
    const jsonString = JSON.stringify(jsonPayload, null, 2);
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate real-time JSON request object
  const jsonPayload = {
    request: {
      endpoint: "https://api.reddikasi.dev/v1/messages",
      method: "POST",
      timestamp: new Date().toISOString(),
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer GuestAccountToken"
      },
      payload: {
        sender_identity: formData.name || "Anonymous User",
        sender_email: formData.email || "guest@system.local",
        message_subject: formData.subject || "No Subject Specified",
        message_body: formData.message || "Establishing terminal handshakes..."
      }
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-cyber-teal/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono text-cyber-teal uppercase tracking-widest">// NET NETWORKING PROTOCOLS</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
            Establish API Terminal Handshake
          </h2>
          <div className="w-16 h-1 bg-cyber-teal rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Traditional Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-panel p-6 md:p-8 rounded-3xl shadow-lg bg-white border border-slate-200/50 dark:border-slate-800/40"
          >
            <div className="flex flex-col gap-6 h-full justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Initialize Contact Request</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed font-mono">
                  Input connection credentials below to dispatch message packets directly to Reddi Kasi database nodes.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div>
                    <label htmlFor="input-name" className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 uppercase">Sender Name</label>
                    <input 
                      type="text" 
                      id="input-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jane Doe"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/50 text-slate-800 dark:text-slate-250 focus:border-cyber-teal dark:focus:border-cyber-teal outline-none transition-all placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="input-email" className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 uppercase">E-Mail Gateway</label>
                    <input 
                      type="email" 
                      id="input-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. developer@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/50 text-slate-800 dark:text-slate-250 focus:border-cyber-teal dark:focus:border-cyber-teal outline-none transition-all placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="input-subject" className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 uppercase">Subject Protocol</label>
                    <input 
                      type="text" 
                      id="input-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Project Collab / Job Interview"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/50 text-slate-800 dark:text-slate-250 focus:border-cyber-teal dark:focus:border-cyber-teal outline-none transition-all placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="input-message" className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 uppercase">Message Body Payload</label>
                    <textarea 
                      id="input-message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write message details..."
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900/50 text-slate-800 dark:text-slate-250 focus:border-cyber-teal dark:focus:border-cyber-teal outline-none transition-all placeholder-slate-400 resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    id="submit-contact-btn"
                    disabled={submitted}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-teal to-cyber-indigo text-white font-bold hover:shadow-lg hover:shadow-cyber-teal/10 transition-all flex items-center justify-center gap-2 border border-white/10 uppercase"
                  >
                    {submitted ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Dispatch Request Payload</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Direct Info details */}
              <div className="flex flex-wrap gap-4 text-[10px] font-mono text-slate-500 pt-6 mt-6 border-t border-slate-200/50 dark:border-slate-800/20">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-cyber-teal" /> HYDERABAD, IN</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyber-indigo" /> REDDIKASI3050@GMAIL.COM</span>
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-cyber-emerald" /> +91 8978305052</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Terminal JSON Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-6 glass-panel rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between bg-slate-950 border border-slate-200/50 dark:border-slate-800/40 text-slate-300 font-mono text-[11px]"
          >
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-800 text-[10px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 font-semibold">api_request_payload_listener.js</span>
              </div>
              <button
                onClick={copyJSON}
                id="copy-json-btn"
                className="p-1 rounded hover:bg-slate-900 text-slate-500 hover:text-white transition-colors"
                title="Copy JSON Payload"
              >
                {copied ? <Check className="w-4 h-4 text-cyber-emerald" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Live Terminal Output */}
            <div className="p-6 overflow-x-auto flex-1 font-mono leading-relaxed max-h-[380px]">
              <pre className="text-slate-350">
                <span className="text-slate-500">// Real-time Reactive API Payload preview</span>
                <br />
                <span className="text-slate-500">// (Watch values change as you type in the form)</span>
                <br /><br />
                <span className="text-amber-500">const</span> <span className="text-cyber-teal">requestPacket</span> = {JSON.stringify(jsonPayload, null, 2)}
              </pre>
            </div>

            {/* Log status strip */}
            <div className="p-4 border-t border-slate-900 flex items-center justify-between text-[9px] text-slate-500 bg-slate-950/50">
              <span>STATUS: LISTENING_ON_PORT_8080</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-cyber-teal animate-ping" /> SECURE_SSL_ACTIVE</span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
