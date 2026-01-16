
import React, { useState } from 'react';
import { Sparkles, Copy, Check, Download, Send, RotateCcw } from 'lucide-react';
import { generateDocumentaryScript } from '../services/geminiService';
import { ScriptContent } from '../types';

const ScriptStudio: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState<ScriptContent | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const result = await generateDocumentaryScript(topic, style);
      setScript(result);
    } catch (error) {
      console.error(error);
      alert("Generation failed. Check your API key or console.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 space-y-6 shadow-2xl">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Content Topic</label>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. The history of artificial intelligence in space exploration..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Tone & Style</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Cinematic">Cinematic Documentary</option>
              <option value="Informative">Fast-Paced Informative</option>
              <option value="Educational">Deep-Dive Educational</option>
              <option value="Storytelling">Emotional Storytelling</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading || !topic}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98]"
            >
              {loading ? (
                <RotateCcw className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {loading ? 'Generating Masterpiece...' : 'Generate Script & Metadata'}
            </button>
          </div>
        </div>
      </div>

      {script && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#111111] rounded-3xl border border-white/5 overflow-hidden">
              <div className="px-8 py-6 bg-white/5 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-semibold text-lg">Full Script</h3>
                <button onClick={() => copyToClipboard(JSON.stringify(script.segments))} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <div className="p-8 space-y-12">
                {script.segments.map((seg, idx) => (
                  <div key={idx} className="relative pl-8 border-l border-blue-500/30">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">{seg.timeframe}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase">Narration</h4>
                        <p className="text-gray-300 leading-relaxed italic">"{seg.narration}"</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase">Visual Direction</h4>
                        <p className="text-sm text-blue-200/80">{seg.visuals}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#111111] p-6 rounded-3xl border border-white/5 space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-500" />
                SEO Metadata
              </h3>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
                <p className="text-sm mt-1">{script.title}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Description Snippet</label>
                <p className="text-sm mt-1 text-gray-400 line-clamp-4">{script.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {script.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10 text-gray-400">
                    #{tag}
                  </span>
                ))}
              </div>
              <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors">
                Apply to YouTube Channel
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl space-y-4 shadow-xl shadow-blue-900/20">
              <h3 className="font-bold text-lg">Next Step</h3>
              <p className="text-sm text-blue-100">Your script is ready! Would you like to generate the matching thumbnail now?</p>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-sm shadow-lg">
                Create Thumbnail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScriptStudio;
