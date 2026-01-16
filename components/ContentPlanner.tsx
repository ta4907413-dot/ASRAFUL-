
import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, CheckCircle2, ChevronRight, Bell, Trash2 } from 'lucide-react';

interface ScheduledTask {
  id: string;
  title: string;
  type: 'Script' | 'Recording' | 'Edit' | 'Upload';
  time: string;
  date: string;
  completed: boolean;
}

const ContentPlanner: React.FC = () => {
  const [tasks, setTasks] = useState<ScheduledTask[]>([
    { id: '1', title: 'Ocean Mystery Documentary Script', type: 'Script', time: '09:00 AM', date: '2024-05-20', completed: true },
    { id: '2', title: 'Thumbnail Design Session', type: 'Edit', time: '01:30 PM', date: '2024-05-20', completed: false },
    { id: '3', title: 'Final Review & SEO Optimization', type: 'Upload', time: '04:00 PM', date: '2024-05-20', completed: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-left-4 duration-500">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Today's Schedule</h2>
            <p className="text-gray-500 mt-1">May 20, 2024 • You have 2 tasks remaining</p>
          </div>
          <button className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg transition-all transform active:scale-95">
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`group p-6 rounded-3xl border transition-all cursor-pointer flex items-center gap-6 ${
                task.completed 
                  ? 'bg-white/5 border-transparent opacity-60' 
                  : 'bg-[#111111] border-white/5 hover:border-blue-500/30'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all ${
                task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-white/10 text-transparent'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    task.type === 'Script' ? 'bg-blue-500/10 text-blue-500' :
                    task.type === 'Recording' ? 'bg-purple-500/10 text-purple-500' :
                    task.type === 'Edit' ? 'bg-orange-500/10 text-orange-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {task.type}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {task.time}
                  </span>
                </div>
                <h3 className={`font-semibold text-lg transition-all ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                  {task.title}
                </h3>
              </div>

              <button className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-500 transition-all">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-[#111111] p-6 rounded-3xl border border-white/5 space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            Upload Reminders
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Daily Upload Alarm</span>
              <div className="w-10 h-5 bg-blue-600 rounded-full relative flex items-center px-1">
                <div className="w-3 h-3 bg-white rounded-full ml-auto"></div>
              </div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl flex items-center gap-4">
              <Clock className="text-gray-500 w-5 h-5" />
              <span className="text-xl font-bold">10:00 AM</span>
              <button className="ml-auto text-xs font-bold text-blue-500">Edit</button>
            </div>
            <p className="text-xs text-gray-500 italic">
              "Consistency is the secret sauce of the YouTube algorithm."
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/20 p-8 rounded-3xl border border-blue-500/20 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h3 className="font-bold text-lg">Productivity Score</h3>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-extrabold text-blue-500">84</span>
              <span className="text-gray-400 font-medium pb-2">/ 100</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="w-[84%] h-full bg-blue-500"></div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              You are in the <strong>top 5%</strong> of creators this week. Keep up the momentum!
            </p>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ContentPlanner;
