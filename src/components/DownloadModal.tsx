import React, { useState } from 'react';
import { X, Download, FileCode, Check, FolderArchive } from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloadedAll, setDownloadedAll] = useState(false);

  if (!isOpen) return null;

  const downloadFile = (filename: string, content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadPackageInfo = () => {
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
    setDownloadedAll(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FolderArchive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Download NexusFlow Source</h3>
              <p className="text-xs text-slate-400">Directed by Atharv Nandkishor Bhanuse</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed">
            You can download the core configuration and source files of NexusFlow directly to your local computer below:
          </p>

          <div className="space-y-2">
            <button
              onClick={handleDownloadPackageInfo}
              className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 flex items-center justify-between transition-all group"
            >
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-indigo-400" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">package.json</h4>
                  <p className="text-xs text-slate-400">Dependencies & project configuration</p>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-white" />
            </button>

            <a
              href="/src/App.tsx"
              target="_blank"
              rel="noreferrer"
              className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 flex items-center justify-between transition-all group block"
            >
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-indigo-400" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">App.tsx</h4>
                  <p className="text-xs text-slate-400">Main React application entry</p>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-white" />
            </a>

            <a
              href="/server.ts"
              target="_blank"
              rel="noreferrer"
              className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 flex items-center justify-between transition-all group block"
            >
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-indigo-400" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">server.ts</h4>
                  <p className="text-xs text-slate-400">Express backend & Gemini API endpoints</p>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-white" />
            </a>
          </div>

          {downloadedAll && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Configuration downloaded successfully!</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Hosted live at <a href="https://ais-dev-vgue7vv7y6c43idzyipi7p-958928954749.asia-southeast1.run.app" target="_blank" rel="noreferrer" className="text-indigo-400 underline">NexusFlow App URL</a>
          </p>
        </div>
      </div>
    </div>
  );
};
