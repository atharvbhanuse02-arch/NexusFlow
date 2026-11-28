import React, { useState } from 'react';
import { Download, FileCode, Check, FolderArchive, Terminal, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const DownloadSection: React.FC = () => {
  const [downloadedPackage, setDownloadedPackage] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);

  const downloadFile = (filename: string, content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadPackage = () => {
    const pkg = {
      name: "nexusflow",
      version: "1.0.0",
      description: "NexusFlow - Modern Workflow & Landing Page Studio directed by Atharv Nandkishor Bhanuse",
      author: "Atharv Nandkishor Bhanuse",
      scripts: {
        dev: "tsx server.ts",
        start: "node server.js",
        build: "vite build"
      }
    };
    downloadFile('package.json', JSON.stringify(pkg, null, 2));
    setDownloadedPackage(true);
    setTimeout(() => setDownloadedPackage(false), 3000);
  };

  const handleCopyInstall = () => {
    navigator.clipboard.writeText("npm install && npm run dev");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  return (
    <section id="download" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>Instant Source Access</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Download & Run NexusFlow Locally
          </h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Get complete ownership of the NexusFlow codebase directed by Atharv Nandkishor Bhanuse. Download core files or run locally with a single command.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Package Config */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <FileCode className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white">Project Configuration</h4>
              <p className="text-slate-400 text-sm">
                Download <code className="text-indigo-300">package.json</code> with all dependencies, scripts, and TypeScript setup.
              </p>
            </div>

            <button
              onClick={handleDownloadPackage}
              className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              {downloadedPackage ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              <span>{downloadedPackage ? 'Downloaded package.json' : 'Download package.json'}</span>
            </button>
          </motion.div>

          {/* Card 2: App & Server Files */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <FolderArchive className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white">Core Source Files</h4>
              <p className="text-slate-400 text-sm">
                Access <code className="text-indigo-300">App.tsx</code> and Express backend <code className="text-indigo-300">server.ts</code> with Gemini API routes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="/src/App.tsx"
                target="_blank"
                rel="noreferrer"
                className="py-3 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 text-slate-200 hover:text-white font-medium text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <span>View App.tsx</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="/server.ts"
                target="_blank"
                rel="noreferrer"
                className="py-3 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 text-slate-200 hover:text-white font-medium text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <span>View server.ts</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

          {/* Card 3: Quick Local Run */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Terminal className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white">Local Execution</h4>
              <p className="text-slate-400 text-sm">
                Run the development server locally on your machine with a single terminal command.
              </p>
            </div>

            <button
              onClick={handleCopyInstall}
              className="w-full py-3.5 px-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 text-emerald-400 font-mono text-xs transition-all flex items-center justify-center gap-2"
            >
              {copiedInstall ? <Check className="w-4 h-4" /> : <Terminal className="w-4 h-4" />}
              <span>{copiedInstall ? 'Copied to clipboard!' : 'npm install && npm run dev'}</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
