
import React from 'react';
import { NavItem, UserStats } from '../types';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Apple, 
  Trophy, 
  Users, 
  ShoppingBag, 
  LineChart,
  Zap,
  Coins,
  Flame,
  Shield,
  Heart,
  Droplet
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeNav: NavItem;
  setActiveNav: (nav: NavItem) => void;
  userStats: UserStats;
}

const Layout: React.FC<LayoutProps> = ({ children, activeNav, setActiveNav, userStats }) => {
  const navItems = [
    { id: NavItem.DASHBOARD, label: 'BASE', icon: LayoutDashboard },
    { id: NavItem.WORKOUTS, label: 'MISSIONS', icon: Dumbbell },
    { id: NavItem.NUTRITION, label: 'LAB', icon: Apple },
    { id: NavItem.QUESTS, label: 'LOGS', icon: Trophy },
    { id: NavItem.SOCIAL, label: 'GUILD', icon: Users },
    { id: NavItem.SHOP, label: 'ARMORY', icon: ShoppingBag },
    { id: NavItem.PROGRESS, label: 'DATA', icon: LineChart },
  ];

  const xpPercentage = (userStats.xp / userStats.maxXp) * 100;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950/80 backdrop-blur-sm text-slate-100 border-[8px] border-slate-900">
      {/* Sidebar: The Character HUD */}
      <aside className="hidden md:flex flex-col w-72 bg-slate-900/90 border-r-2 border-indigo-500/30">
        <div className="p-8 border-b border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-indigo-500/20 transition-all duration-700"></div>
          <h1 className="text-4xl font-game text-indigo-400 flex items-center gap-3 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]">
            <Shield className="fill-indigo-500/20" size={32} /> FITQUEST
          </h1>
          <div className="text-[10px] text-indigo-300 font-bold tracking-[0.3em] mt-1 opacity-60">SYSTEM v2.5.0-ALPHA</div>
        </div>
        
        {/* Character Portrait Area */}
        <div className="p-6 space-y-4 border-b border-slate-800 bg-indigo-500/5">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 rounded-lg border-2 border-indigo-500 bg-slate-800 flex items-center justify-center text-3xl font-game glow-indigo overflow-hidden relative group">
              <img src="https://picsum.photos/seed/player1/100" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-indigo-500/20 mix-blend-overlay"></div>
            </div>
            <div>
              <div className="font-game text-xl leading-none">PLAYER_01</div>
              <div className="text-xs text-indigo-400 font-bold">WARRIOR CLASS</div>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i <= userStats.level ? 'bg-indigo-400 shadow-[0_0_5px_rgba(129,140,248,0.8)]' : 'bg-slate-700'}`}></div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <StatusGauge icon={<Heart size={12} className="text-rose-400" />} label="VIT" value={85} color="bg-rose-500" />
            <StatusGauge icon={<Droplet size={12} className="text-blue-400" />} label="HYD" value={60} color="bg-blue-500" />
            <StatusGauge icon={<Zap size={12} className="text-yellow-400" />} label="PWR" value={xpPercentage} color="bg-indigo-500" labelRight={`LVL ${userStats.level}`} />
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-md transition-all group relative overflow-hidden ${
                activeNav === item.id 
                ? 'bg-indigo-600/20 text-indigo-100 border-l-4 border-indigo-500' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3 relative z-10">
                <item.icon size={18} className={activeNav === item.id ? 'text-indigo-400' : 'text-slate-600'} />
                <span className="font-game text-lg tracking-widest">{item.label}</span>
              </div>
              {activeNav === item.id && <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></div>}
            </button>
          ))}
        </nav>

        <div className="p-6 bg-slate-900/50">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase mb-2">
            <span>Terminal Connection</span>
            <span className="text-emerald-500 animate-pulse">● Online</span>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 flex items-center justify-between px-8 bg-slate-900/80 border-b-2 border-indigo-500/30 shrink-0 backdrop-blur-md relative z-20">
          <div className="md:hidden font-game text-3xl text-indigo-400">FITQUEST</div>
          
          <div className="hidden md:flex items-center gap-8">
             <div className="flex flex-col">
               <span className="text-[10px] font-bold text-slate-500 leading-none">CURRENT_LOCATION</span>
               <span className="text-sm font-game tracking-widest text-indigo-300">{activeNav} SECTOR</span>
             </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
               <span className="text-[10px] font-bold text-slate-500 leading-none uppercase">Loot Credits</span>
               <div className="flex items-center gap-2">
                 <Coins size={16} className="text-yellow-400" />
                 <span className="font-game text-xl text-yellow-200">{userStats.currency.toLocaleString()}</span>
               </div>
            </div>
            <div className="flex flex-col items-end border-l border-slate-700 pl-6">
               <span className="text-[10px] font-bold text-slate-500 leading-none uppercase">Active Streak</span>
               <div className="flex items-center gap-2">
                 <Flame size={16} className="text-orange-500" />
                 <span className="font-game text-xl text-orange-400">{userStats.streak} DAYS</span>
               </div>
            </div>
          </div>
        </header>

        {/* Content Area with HUD Overlays */}
        <div className="flex-1 overflow-y-auto p-8 relative scrollbar-hide">
          <div className="max-w-6xl mx-auto pb-24">
            {children}
          </div>
        </div>

        {/* Bottom HUD Bars for Mobile */}
        <nav className="md:hidden flex justify-around items-center h-20 bg-slate-900 border-t-2 border-indigo-500/30 shrink-0 backdrop-blur-lg">
          {navItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center gap-1 ${
                activeNav === item.id ? 'text-indigo-400' : 'text-slate-500'
              }`}
            >
              <item.icon size={24} className={activeNav === item.id ? 'drop-shadow-[0_0_8px_rgba(129,140,248,0.8)]' : ''} />
              <span className="text-[10px] font-game tracking-wider uppercase">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

const StatusGauge = ({ icon, label, value, color, labelRight }: any) => (
  <div className="space-y-1">
    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
      <div className="flex items-center gap-1 uppercase">
        {icon} <span>{label}</span>
      </div>
      <span>{labelRight || `${Math.round(value)}%`}</span>
    </div>
    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
      <div 
        className={`h-full ${color} transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(255,255,255,0.2)]`} 
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export default Layout;
