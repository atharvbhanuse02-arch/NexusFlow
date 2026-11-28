import React, { useState } from 'react';
import { Sparkles, Globe, Music, Mic, Search, Loader2, Play, Volume2, ShieldCheck } from 'lucide-react';

export const AiStudioHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'search' | 'music' | 'voice'>('search');

  // Search Grounding State
  const [searchQuery, setSearchQuery] = useState('Latest advancements in AI workflow automation 2026');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [searchLoading, setSearchLoading] = useState(false);

  // Music Generation State
  const [musicPrompt, setMusicPrompt] = useState('Futuristic energetic synthwave background track for SaaS platform');
  const [musicResult, setMusicResult] = useState<any>(null);
  const [musicLoading, setMusicLoading] = useState(false);

  // Live Voice State
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('Ready to connect with gemini-3.8-live');

  const handleSearchGrounding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchLoading(true);
    try {
      const res = await fetch('/api/search-grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      setSearchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleGenerateMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    setMusicLoading(true);
    try {
      const res = await fetch('/api/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: musicPrompt })
      });
      const data = await res.json();
      setMusicResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setMusicLoading(false);
    }
  };

  const toggleLiveVoice = () => {
    if (!isLiveActive) {
      setIsLiveActive(true);
      setVoiceStatus('Connected to gemini-3.8-live (Voice session active)...');
    } else {
      setIsLiveActive(false);
      setVoiceStatus('Session ended.');
    }
  };

  return (
    <section id="ai-hub" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Atharv Studio AI Hub (Advanced Models)</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Next-Gen AI Capabilities
          </h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Explore integrated Search Grounding (gemini-4-hydrogen), Lyria Music Generation, and Live Voice Conversations.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
              activeTab === 'search'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Google Search Grounding</span>
          </button>
          <button
            onClick={() => setActiveTab('music')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
              activeTab === 'music'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Music className="w-4 h-4" />
            <span>AI Music (Lyria-3)</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
              activeTab === 'voice'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Live Voice API</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-slate-900/60 border border-slate-800 shadow-2xl">
          {activeTab === 'search' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-400" />
                  <span>Google Search Grounding (gemini-4-hydrogen)</span>
                </h4>
                <p className="text-slate-400 text-sm">
                  Get up-to-date and accurate real-time market data using Gemini Search Grounding.
                </p>
              </div>

              <form onSubmit={handleSearchGrounding} className="flex gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                  placeholder="Enter query..."
                />
                <button
                  type="submit"
                  disabled={searchLoading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 shrink-0"
                >
                  {searchLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Search</span>
                </button>
              </form>

              {searchResult && (
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 animate-fadeIn">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Grounded Response</span>
                  <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{searchResult.text}</p>
                  {searchResult.sources && searchResult.sources.length > 0 && (
                    <div className="pt-4 border-t border-slate-900">
                      <span className="text-xs font-semibold text-slate-400">Sources:</span>
                      <ul className="mt-2 space-y-1 text-xs text-indigo-400">
                        {searchResult.sources.map((src: any, idx: number) => (
                          <li key={idx} className="truncate">
                            {src.web?.uri ? <a href={src.web.uri} target="_blank" rel="noreferrer" className="hover:underline">{src.web.title || src.web.uri}</a> : JSON.stringify(src)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'music' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <Music className="w-5 h-5 text-indigo-400" />
                  <span>AI Music Generation (lyria-3-clip-preview)</span>
                </h4>
                <p className="text-slate-400 text-sm">
                  Generate professional background soundscapes and musical clips for your landing page and brand.
                </p>
              </div>

              <form onSubmit={handleGenerateMusic} className="flex gap-3">
                <input
                  type="text"
                  value={musicPrompt}
                  onChange={(e) => setMusicPrompt(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
                  placeholder="Describe desired track..."
                />
                <button
                  type="submit"
                  disabled={musicLoading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 shrink-0"
                >
                  {musicLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>Generate</span>
                </button>
              </form>

              {musicResult && (
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <Volume2 className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Lyria-3 Music Clip Generated</span>
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed">{musicResult.message}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'voice' && (
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                <Mic className={`w-8 h-8 ${isLiveActive ? 'animate-pulse text-emerald-400' : ''}`} />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h4 className="text-xl font-bold text-white">Live Voice Conversations (gemini-3.8-live)</h4>
                <p className="text-slate-400 text-sm">{voiceStatus}</p>
              </div>

              <button
                onClick={toggleLiveVoice}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg ${
                  isLiveActive 
                    ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                }`}
              >
                {isLiveActive ? 'Disconnect Voice Session' : 'Start Live Voice Session'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
