
import React, { useState } from 'react';
import { ImageIcon, Sparkles, Download, RotateCcw, ImagePlus, Wand2 } from 'lucide-react';
import { generateThumbnailImage } from '../services/geminiService';

const ThumbnailLab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setGenerating(true);
    try {
      const url = await generateThumbnailImage(prompt);
      setImageUrl(url);
    } catch (error) {
      console.error(error);
      alert("Failed to generate thumbnail.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Wand2 className="text-blue-500 w-7 h-7" />
              Thumbnail Creator
            </h2>
            <p className="text-gray-400">Describe the perfect thumbnail. Our AI will handle the composition, lighting, and cinematic style.</p>
          </div>

          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A hyper-realistic space voyager looking at a distant galaxy, deep blues and glowing oranges, cinematic lighting..."
              className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-6 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={generating || !prompt}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98]"
            >
              {generating ? <RotateCcw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {generating ? 'Creating High-Res Asset...' : 'Generate Thumbnail'}
            </button>
          </div>

          <div className="pt-6 border-t border-white/5">
            <p className="text-xs font-bold text-gray-500 uppercase mb-4">Style Presets</p>
            <div className="flex flex-wrap gap-2">
              {['Cinematic', 'Minimalist', 'Vibrant', 'Dark Mode', 'Epic'].map(style => (
                <button 
                  key={style}
                  onClick={() => setPrompt(prev => `${prev} ${style} style`.trim())}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-medium transition-colors"
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="aspect-video w-full rounded-3xl bg-[#111111] border-2 border-dashed border-white/10 flex items-center justify-center overflow-hidden shadow-2xl transition-all group-hover:border-blue-500/30">
            {imageUrl ? (
              <img src={imageUrl} alt="Generated Thumbnail" className="w-full h-full object-cover animate-in zoom-in-95 duration-700" />
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto">
                  <ImagePlus className="w-8 h-8 text-gray-600" />
                </div>
                <p className="text-gray-500 font-medium">Your preview will appear here</p>
              </div>
            )}

            {generating && (
              <div className="absolute inset-0 bg-[#0a0a0a]/60 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-10">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white font-bold tracking-widest text-sm uppercase">Rendering AI Art</p>
              </div>
            )}
          </div>

          {imageUrl && (
            <div className="absolute top-6 right-6 flex gap-2">
              <button className="p-3 bg-black/60 backdrop-blur-md hover:bg-black/80 rounded-2xl text-white transition-all">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-3 bg-black/60 backdrop-blur-md hover:bg-black/80 rounded-2xl text-white transition-all">
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          )}

          <div className="mt-6 flex justify-between items-center px-2">
            <p className="text-sm text-gray-500">Native Resolution: 1280x720 (High Quality)</p>
            <button className="text-sm font-bold text-blue-500 hover:text-blue-400 transition-colors">
              Advanced Upscale (2K)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailLab;
