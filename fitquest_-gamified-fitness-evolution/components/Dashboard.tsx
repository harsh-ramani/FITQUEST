
import React from 'react';
import { UserStats, Quest } from '../types';
// Added Shield to the imported icons from lucide-react
import { CheckCircle2, Circle, Flame, Target, Droplets, Utensils, Zap, ChevronRight, Activity, Shield } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  quests: Quest[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, quests }) => {
  const activeQuests = quests.filter(q => !q.completed && q.type === 'daily');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-[0.2em] uppercase mb-1">
            <Activity size={14} /> Mission Command Center
          </div>
          <h2 className="text-5xl font-game tracking-wider text-slate-100">OVERVIEW_STATIC</h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex gap-4 text-xs font-bold text-slate-500">
           <div>SESSION_TIME: <span className="text-indigo-400">01:42:00</span></div>
           <div>THREAT_LEVEL: <span className="text-rose-500">LOW</span></div>
        </div>
      </header>

      {/* Hero Stats as HUD Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <HudModule 
          label="CALORIC_EXP" 
          value={stats.caloriesBurned} 
          unit="KCAL" 
          icon={<Flame className="text-orange-500" />} 
          sub="DAILY_TARGET: 2500"
          accent="border-orange-500/40"
          bg="bg-orange-500/5"
        />
        <HudModule 
          label="MATTER_INPUT" 
          value={stats.caloriesConsumed} 
          unit="KCAL" 
          icon={<Utensils className="text-emerald-500" />} 
          sub="FUEL_QUALITY: OPTIMAL"
          accent="border-emerald-500/40"
          bg="bg-emerald-500/5"
        />
        <HudModule 
          label="QUEST_PROGRESS" 
          value={75} 
          unit="%" 
          icon={<Target className="text-indigo-500" />} 
          sub="NEXT_RANK: SILVER"
          accent="border-indigo-500/40"
          bg="bg-indigo-500/5"
        />
        <HudModule 
          label="H2O_SATURATION" 
          value={stats.waterIntake} 
          unit="UNITS" 
          icon={<Droplets className="text-blue-500" />} 
          sub="CRITICAL: < 3"
          accent="border-blue-500/40"
          bg="bg-blue-500/5"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quest Log Module */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 className="text-2xl font-game tracking-widest flex items-center gap-3">
              <Zap size={24} className="text-indigo-400" /> ACTIVE_BOUNTIES
            </h3>
            <button className="text-[10px] font-bold text-indigo-400 hover:text-white transition-colors bg-indigo-500/10 px-3 py-1 rounded border border-indigo-500/20">
              EXPAND_LIST
            </button>
          </div>
          
          <div className="space-y-4">
            {activeQuests.map(quest => (
              <div key={quest.id} className="group relative bg-slate-900/40 border border-slate-800/80 rounded-xl p-5 flex items-center gap-6 hover:border-indigo-500/50 transition-all hover:bg-slate-900/60 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-12 h-12 bg-slate-800 rounded border border-slate-700 flex items-center justify-center text-indigo-400 group-hover:glow-indigo transition-all">
                  <Target size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-500 font-bold uppercase">{quest.type}</span>
                    <h4 className="font-game text-xl tracking-wider">{quest.title}</h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 uppercase leading-tight">{quest.description}</p>
                </div>
                <div className="text-right border-l border-slate-800 pl-6">
                  <div className="text-xl font-game text-indigo-400 leading-none">+{quest.rewardXp} <span className="text-[10px]">XP</span></div>
                  <div className="text-sm font-game text-yellow-500 mt-1">+{quest.rewardCurrency} <span className="text-[10px]">CR</span></div>
                </div>
                <ChevronRight size={20} className="text-slate-700 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
              </div>
            ))}
          </div>
        </div>

        {/* Attribute Visualizer */}
        <div className="bg-slate-900/80 border-2 border-indigo-500/20 rounded-xl p-8 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            {/* Shield icon is now correctly imported */}
            <Shield size={120} className="text-indigo-500" />
          </div>
          <h3 className="text-2xl font-game tracking-widest mb-8 border-b border-slate-800 pb-2">BODY_STATS</h3>
          
          <div className="space-y-8">
            <AttributeBar label="STR" value={60} color="bg-indigo-500" glow="glow-indigo" />
            <AttributeBar label="STM" value={45} color="bg-rose-500" glow="glow-rose" />
            <AttributeBar label="AGL" value={30} color="bg-emerald-500" glow="glow-emerald" />
            <AttributeBar label="INT" value={75} color="bg-blue-500" glow="glow-blue" />
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 space-y-4">
             <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-500">
               <span>Next Rank Evolution</span>
               <span className="text-indigo-400">Guardian</span>
             </div>
             <div className="h-1 bg-slate-800 rounded-full">
               <div className="h-full bg-indigo-500 w-2/3 glow-indigo"></div>
             </div>
             <button className="w-full mt-2 py-4 font-game text-lg tracking-[0.2em] bg-indigo-600/10 border border-indigo-500/30 rounded text-indigo-100 hover:bg-indigo-600/20 hover:border-indigo-500 transition-all uppercase animate-pulse-border">
               ACCESS_SKILL_TREE
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const HudModule = ({ label, value, unit, icon, sub, accent, bg }: any) => (
  <div className={`p-5 rounded-lg border-b-4 ${accent} ${bg} relative group overflow-hidden transition-all hover:-translate-y-1 bg-slate-900/60 backdrop-blur-sm`}>
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
    <div className="flex justify-between items-start mb-4">
      <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">{label}</span>
      <div className="p-2 bg-slate-800/50 rounded border border-slate-700/50 group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-4xl font-game tracking-wider leading-none">{value}</span>
      <span className="text-xs font-bold text-slate-500 tracking-tighter">{unit}</span>
    </div>
    <div className="mt-4 text-[9px] font-bold text-slate-600 uppercase tracking-widest border-t border-slate-800 pt-2 flex items-center gap-2">
       <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> {sub}
    </div>
  </div>
);

const AttributeBar = ({ label, value, color, glow }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
      <div className="text-lg font-game text-slate-300 tracking-widest leading-none">{label}</div>
      <div className={`text-xs font-bold text-slate-500`}>{value} <span className="text-[10px]">PT</span></div>
    </div>
    <div className="h-3 bg-slate-800 rounded-sm p-0.5 border border-slate-700">
      <div 
        className={`h-full ${color} ${glow} transition-all duration-1000 ease-out`} 
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export default Dashboard;
