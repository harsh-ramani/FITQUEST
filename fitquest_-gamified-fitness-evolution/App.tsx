
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Workouts from './components/Workouts';
import Nutrition from './components/Nutrition';
import Quests from './components/Quests';
import { NavItem, UserStats } from './types';
import { 
  INITIAL_USER_STATS, 
  MOCK_QUESTS, 
  MOCK_ACHIEVEMENTS, 
  MOCK_ROUTINES,
  MOCK_LEADERBOARD 
} from './constants';
import { 
  Users, 
  MessageSquare, 
  ShoppingBag, 
  LineChart, 
  BarChart, 
  TrendingUp,
  Award
} from 'lucide-react';

const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>(NavItem.DASHBOARD);
  const [userStats, setUserStats] = useState<UserStats>(INITIAL_USER_STATS);

  // Mocking navigation rendering
  const renderContent = () => {
    switch (activeNav) {
      case NavItem.DASHBOARD:
        return <Dashboard stats={userStats} quests={MOCK_QUESTS} />;
      case NavItem.WORKOUTS:
        return <Workouts routines={MOCK_ROUTINES} />;
      case NavItem.NUTRITION:
        return <Nutrition />;
      case NavItem.QUESTS:
        return <Quests quests={MOCK_QUESTS} achievements={MOCK_ACHIEVEMENTS} />;
      case NavItem.SOCIAL:
        return <SocialView />;
      case NavItem.SHOP:
        return <ShopView stats={userStats} />;
      case NavItem.PROGRESS:
        return <ProgressView />;
      default:
        return <Dashboard stats={userStats} quests={MOCK_QUESTS} />;
    }
  };

  return (
    <Layout activeNav={activeNav} setActiveNav={setActiveNav} userStats={userStats}>
      {renderContent()}
    </Layout>
  );
};

// Sub-views that would normally be separate files but kept here for structural simplicity
const SocialView = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
    <div className="lg:col-span-2 space-y-6">
      <h2 className="text-3xl font-bold flex items-center gap-3">
        <Users size={32} className="text-indigo-500" /> Community Hub
      </h2>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold">Global Leaderboard</h3>
          <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">Season 5</span>
        </div>
        <div className="space-y-4">
          {MOCK_LEADERBOARD.map((entry, idx) => (
            <div key={entry.id} className={`flex items-center gap-4 p-4 rounded-2xl border ${entry.id === '3' ? 'bg-indigo-500/10 border-indigo-500/50' : 'bg-slate-950 border-slate-800'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx < 3 ? 'bg-yellow-500 text-slate-900' : 'bg-slate-800'}`}>
                {idx + 1}
              </div>
              <img src={entry.avatar} alt={entry.name} className="w-12 h-12 rounded-full border-2 border-slate-800" />
              <div className="flex-1">
                <div className="font-bold flex items-center gap-2">
                  {entry.name} {entry.id === '3' && <span className="text-[10px] bg-indigo-500 px-1.5 py-0.5 rounded text-white uppercase">You</span>}
                </div>
                <div className="text-xs text-slate-500">Level {entry.level} Adventurer</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-game text-indigo-400">{entry.xp} XP</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-[400px] flex flex-col">
        <h3 className="font-bold mb-4 flex items-center gap-2"><MessageSquare size={18} className="text-indigo-500" /> Team Chat</h3>
        <div className="flex-1 space-y-4 overflow-y-auto mb-4 pr-2">
          <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none">
            <div className="text-[10px] font-bold text-indigo-400 mb-1">Alex Fit</div>
            <p className="text-xs">Anyone up for a virtual run today?</p>
          </div>
          <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none">
            <div className="text-[10px] font-bold text-indigo-400 mb-1">Sarah Strong</div>
            <p className="text-xs">Just completed Leg Day Hard mode. Dying!</p>
          </div>
          <div className="bg-indigo-600 p-3 rounded-2xl rounded-tr-none self-end ml-8">
            <p className="text-xs">Keep it up Sarah! Level 6 soon?</p>
          </div>
        </div>
        <div className="relative">
          <input type="text" placeholder="Send a message..." className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-4 text-xs focus:border-indigo-500 outline-none transition-all" />
        </div>
      </div>
    </div>
  </div>
);

const ShopView = ({ stats }: { stats: UserStats }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <header className="flex justify-between items-end">
      <div>
        <h2 className="text-3xl font-bold">Loot & Rewards</h2>
        <p className="text-slate-400">Trade your hard-earned credits for real and virtual items.</p>
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { name: '10% Gift Voucher', cost: 500, desc: 'Discount for Amazon Fitness', type: 'Coupon' },
        { name: 'Golden Avatar Skin', cost: 1200, desc: 'Show off your elite status', type: 'Virtual' },
        { name: 'Double XP Potion', cost: 300, desc: 'Earn 2x XP for 24 hours', type: 'Power-up' },
        { name: 'Monthly Gym Pass', cost: 5000, desc: 'Partner Gym Access', type: 'Real' },
      ].map((item, i) => (
        <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col gap-4 hover:border-indigo-500/50 transition-all group">
          <div className="h-32 bg-slate-800 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
             {item.type === 'Coupon' ? '🎟️' : item.type === 'Virtual' ? '✨' : item.type === 'Power-up' ? '🧪' : '🏢'}
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{item.type}</span>
            <h3 className="text-lg font-bold">{item.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
          </div>
          <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${stats.currency >= item.cost ? 'bg-yellow-500 text-slate-900 hover:bg-yellow-400' : 'bg-slate-800 text-slate-600 cursor-not-allowed'}`}>
            {item.cost} CREDITS
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ProgressView = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <h2 className="text-3xl font-bold">Progress Dashboard</h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
        <h3 className="font-bold flex items-center gap-2 mb-6"><TrendingUp size={20} className="text-indigo-500" /> Weight Evolution</h3>
        <div className="h-64 flex items-end gap-2">
          {[40, 60, 45, 80, 55, 70, 95].map((h, i) => (
            <div key={i} className="flex-1 bg-indigo-500/20 rounded-t-lg relative group transition-all hover:bg-indigo-500/40" style={{ height: `${h}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-[10px] font-bold transition-opacity">7{i}kg</div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-500 uppercase">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center items-center text-center gap-3">
          <BarChart className="text-indigo-500" size={32} />
          <div className="text-2xl font-game">12,450</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Steps Monthly</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center items-center text-center gap-3">
          <Award className="text-yellow-500" size={32} />
          <div className="text-2xl font-game">Gold</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Rank</div>
        </div>
        <div className="col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6">
           <div className="flex justify-between items-center mb-4">
             <h4 className="font-bold">Strength Milestone</h4>
             <span className="text-xs text-indigo-400 font-bold">85% Complete</span>
           </div>
           <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-indigo-500 w-[85%] shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
           </div>
           <p className="text-[10px] text-slate-500 mt-3 italic">"Finish 2 more Strength sessions to reach the 'Warrior' title."</p>
        </div>
      </div>
    </div>
  </div>
);

export default App;
