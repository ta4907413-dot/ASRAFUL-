
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Calendar, 
  Youtube, 
  Menu, 
  X,
  Bell,
  CheckCircle2,
  Clock,
  TrendingUp,
  Activity
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ScriptStudio from './components/ScriptStudio';
import ThumbnailLab from './components/ThumbnailLab';
import ContentPlanner from './components/ContentPlanner';
import YouTubeHub from './components/YouTubeHub';
import { ViewType } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scripts', label: 'Script Studio', icon: FileText },
    { id: 'thumbnails', label: 'Thumbnail Lab', icon: ImageIcon },
    { id: 'planner', label: 'Content Planner', icon: Calendar },
    { id: 'youtube', label: 'YouTube Hub', icon: Youtube },
  ];

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } transition-all duration-300 bg-[#111111] border-r border-white/10 flex flex-col z-50`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Activity className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">CreatorPilot</span>}
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 ${
                activeView === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-[#0a0a0a]">
        <header className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold capitalize">{activeView.replace('-', ' ')}</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-white relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="text-right">
                <p className="text-sm font-medium">Alex Creator</p>
                <p className="text-xs text-gray-500">Pro Plan</p>
              </div>
              <img src="https://picsum.photos/seed/creator/40/40" className="w-10 h-10 rounded-full border border-white/10" alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'scripts' && <ScriptStudio />}
          {activeView === 'thumbnails' && <ThumbnailLab />}
          {activeView === 'planner' && <ContentPlanner />}
          {activeView === 'youtube' && <YouTubeHub />}
        </div>
      </main>
    </div>
  );
};

export default App;
