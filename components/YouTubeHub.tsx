
import React, { useState } from 'react';
import { Youtube, ShieldCheck, Search, Activity, ArrowUpRight, CheckCircle2, AlertTriangle, Wand2, X, Play, BarChart3, Globe, List } from 'lucide-react';
import { VideoData, AuditResult } from '../types';
import { auditVideoSEO } from '../services/geminiService';

const MOCK_VIDEOS: VideoData[] = [
  {
    id: 'v1',
    title: 'The Hidden Physics of Black Holes',
    views: 45200,
    likes: 3200,
    comments: 142,
    thumbnail: 'https://picsum.photos/seed/space1/320/180',
    publishedAt: '2 days ago',
    seoScore: 68,
    description: 'A deep dive into the mathematics of singularities and the event horizon.',
    tags: ['space', 'physics', 'black holes', 'science']
  },
  {
    id: 'v2',
    title: 'Why AI is Changing Everything',
    views: 128000,
    likes: 9500,
    comments: 890,
    thumbnail: 'https://picsum.photos/seed/ai2/320/180',
    publishedAt: '1 week ago',
    seoScore: 92,
    description: 'The impact of large language models on society, work, and art.',
    tags: ['ai', 'tech', 'future', 'coding']
  },
  {
    id: 'v3',
    title: 'Modern Architecture in 2024',
    views: 12400,
    likes: 450,
    comments: 21,
    thumbnail: 'https://picsum.photos/seed/arch/320/180',
    publishedAt: '3 weeks ago',
    seoScore: 45,
    description: 'Looking at the trends in structural design this year.',
    tags: ['design', 'modern']
  }
];

const YouTubeHub: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);

  const runAudit = async (video: VideoData) => {
    setIsAuditing(true);
    try {
      const result = await auditVideoSEO(video);
      setAuditResult(result);
    } catch (e) {
      alert("Failed to audit video. Is your API key set?");
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-black flex items-center gap-3">
            <Youtube className="w-10 h-10 text-red-600" />
            Channel Intelligence
          </h2>
          <p className="text-gray-500 mt-1 font-medium flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Connected to: <span className="text-white">youtube.com/@AlexCreator</span>
          </p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input placeholder="Search videos..." className="bg-[#111111] border border-white/5 rounded-2xl pl-11 pr-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 px-2">
            <Play className="w-4 h-4 text-red-500" />
            Recent Content
          </h3>
          {MOCK_VIDEOS.map((video) => (
            <div 
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className={`group flex gap-6 p-5 rounded-3xl border transition-all cursor-pointer ${
                selectedVideo?.id === video.id 
                  ? 'bg-blue-600/10 border-blue-500/40 shadow-xl shadow-blue-500/10' 
                  : 'bg-[#111111] border-white/5 hover:border-white/20'
              }`}
            >
              <div className="relative w-48 h-28 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg">
                <img src={video.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={video.title} />
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 backdrop-blur text-[10px] font-bold rounded uppercase">12:45</div>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                <div>
                  <h4 className="font-bold text-lg truncate mb-1">{video.title}</h4>
                  <p className="text-xs text-gray-500">{video.publishedAt} • {video.views.toLocaleString()} views</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest">SEO Score</span>
                    <span className={`text-sm font-black ${video.seoScore > 80 ? 'text-green-500' : video.seoScore > 60 ? 'text-blue-500' : 'text-orange-500'}`}>
                      {video.seoScore}%
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest">Growth</span>
                    <span className="text-sm font-black text-green-500 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      8.4%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Audit Panel */}
        <div className="space-y-6">
          <div className="bg-[#111111] rounded-3xl border border-white/5 p-8 relative overflow-hidden">
            {!selectedVideo ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mx-auto text-gray-600">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <p className="text-gray-500 font-medium">Select a video to run an <br/> AI SEO Diagnosis</p>
              </div>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-xl leading-tight">Video Audit</h3>
                  <button onClick={() => {setSelectedVideo(null); setAuditResult(null);}} className="p-1 hover:bg-white/5 rounded-lg text-gray-500">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-xs font-bold text-gray-500 uppercase mb-2">Selected Performance</p>
                  <p className="text-sm font-bold truncate">{selectedVideo.title}</p>
                </div>

                <button 
                  onClick={() => runAudit(selectedVideo)}
                  disabled={isAuditing}
                  className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-lg shadow-red-600/20"
                >
                  {isAuditing ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <Wand2 className="w-5 h-5" />
                  )}
                  {isAuditing ? 'Auditing Metadata...' : 'Run AI Diagnosis'}
                </button>

                {auditResult && (
                  <div className="space-y-6 pt-4 border-t border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">SEO Health</span>
                      <span className={`text-2xl font-black ${auditResult.overallScore > 80 ? 'text-green-500' : 'text-orange-500'}`}>
                        {auditResult.overallScore}/100
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Identified Mistakes</p>
                      {auditResult.mistakes.map((mistake, i) => (
                        <div key={i} className="flex gap-3 text-xs text-red-400 bg-red-400/5 p-3 rounded-xl border border-red-400/10">
                          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                          {mistake}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Recommended Changes</p>
                      {auditResult.recommendations.map((rec, i) => (
                        <div key={i} className="space-y-1.5 p-4 bg-white/5 rounded-2xl border border-white/5">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded font-bold uppercase">{rec.field}</span>
                            <span className={`text-[10px] font-bold uppercase ${rec.impact === 'High' ? 'text-green-500' : 'text-yellow-500'}`}>
                              {rec.impact} Impact
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white/90">{rec.issue}</p>
                          <p className="text-xs text-gray-500 italic">"Try: {rec.recommendation}"</p>
                        </div>
                      ))}
                    </div>

                    <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Apply All Fixes
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouTubeHub;
