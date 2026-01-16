
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Video, Clock, AlertTriangle, ChevronRight, Activity } from 'lucide-react';

const data = [
  { name: 'Mon', views: 4000, subs: 240 },
  { name: 'Tue', views: 3000, subs: 139 },
  { name: 'Wed', views: 5000, subs: 980 },
  { name: 'Thu', views: 2780, subs: 390 },
  { name: 'Fri', views: 6890, subs: 480 },
  { name: 'Sat', views: 9390, subs: 380 },
  { name: 'Sun', views: 12490, subs: 430 },
];

const StatCard: React.FC<{ icon: any, label: string, value: string, trend: string, color: string, realtime?: boolean }> = ({ icon: Icon, label, value, trend, color, realtime }) => (
  <div className="relative overflow-hidden bg-[#111111] p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
    {realtime && (
      <div className="absolute top-0 right-0 px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 rounded-bl-xl border-l border-b border-green-500/20">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
        Live
      </div>
    )}
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl bg-${color}-500/10 text-${color}-500 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-xs font-bold text-green-400 flex items-center gap-1">
        <TrendingUp className="w-3 h-3" />
        {trend}
      </span>
    </div>
    <p className="text-gray-400 text-sm font-medium mb-1">{label}</p>
    <h3 className="text-3xl font-black tracking-tight">{value}</h3>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Real-time Ticker */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Users} label="Real-time Subscribers" value="132,842" trend="+1,204" color="blue" realtime />
        <StatCard icon={TrendingUp} label="Total Views" value="2.1M" trend="+24.2%" color="green" />
        <StatCard icon={Clock} label="Avg. Watch Time" value="4:12" trend="+0:32" color="orange" realtime />
        <StatCard icon={Activity} label="Channel RPM" value="$4.82" trend="+5.2%" color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 relative group">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold">Audience Retention & Views</h3>
                <p className="text-sm text-gray-500">Peak performance during weekend morning hours</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white/5 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors">Views</button>
                <button className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-white transition-colors">Revenue</button>
              </div>
            </div>
            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#444" fontSize={11} tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis stroke="#444" fontSize={11} tickLine={false} axisLine={false} tickMargin={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '16px', padding: '12px' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#3b82f6" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorViews)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl -z-0"></div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Channel Health Audit
            </h3>
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/10">
                <p className="text-sm font-bold text-orange-200">Consistency Drop</p>
                <p className="text-xs text-orange-200/60 mt-1">You haven't uploaded in 4 days. Your average reach drops by 12% after day 5.</p>
              </div>
              <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                <p className="text-sm font-bold text-blue-200">Thumbnail Saturation</p>
                <p className="text-xs text-blue-200/60 mt-1">Recent videos have similar colors. Try neon accents to boost CTR.</p>
              </div>
              <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10">
                <p className="text-sm font-bold text-red-200">SEO Conflict</p>
                <p className="text-xs text-red-200/60 mt-1">V3 videos are missing localized tags. AI suggests adding 5 new region tags.</p>
              </div>
            </div>
            <button className="w-full mt-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 group">
              Fix All Issues
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
