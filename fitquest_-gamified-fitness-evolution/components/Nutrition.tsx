
import React, { useState, useEffect } from 'react';
import { Utensils, Zap, ShoppingBag, Plus, Sparkles, Heart, FlaskConical, Scale, ScrollText } from 'lucide-react';
import { getNutritionTips, getHealthyRecipe } from '../services/gemini';

const Nutrition: React.FC = () => {
  const [tips, setTips] = useState<any[]>([]);
  const [recipe, setRecipe] = useState<any>(null);
  const [loadingTips, setLoadingTips] = useState(false);
  const [loadingRecipe, setLoadingRecipe] = useState(false);

  const fetchTips = async () => {
    setLoadingTips(true);
    const result = await getNutritionTips();
    setTips(result);
    setLoadingTips(false);
  };

  const fetchRecipe = async () => {
    setLoadingRecipe(true);
    const result = await getHealthyRecipe();
    setRecipe(result);
    setLoadingRecipe(false);
  };

  useEffect(() => {
    fetchTips();
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold tracking-[0.2em] uppercase mb-1">
             <FlaskConical size={14} /> Alchemy Lab
          </div>
          <h2 className="text-5xl font-game tracking-wider text-slate-100">BIO_OPTIMIZATION</h2>
          <p className="text-slate-500 uppercase text-xs font-bold mt-2 tracking-widest">Analyze and synthesize molecular inputs for maximum stat buffs.</p>
        </div>
        <button 
          onClick={fetchRecipe} 
          disabled={loadingRecipe} 
          className="group relative flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded font-game text-xl tracking-widest shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all disabled:opacity-50 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          {loadingRecipe ? 'SYNTHESIZING...' : <><Zap size={20} className="animate-pulse" /> SCAN_HEALTHY_SCHEMATIC</>}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Input Log Column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900/80 border-2 border-emerald-500/20 rounded-xl p-8 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50"></div>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-game tracking-widest flex items-center gap-3">
                <Plus className="text-emerald-400" /> REGISTER_CONSUMABLE
              </h3>
              <div className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded border border-emerald-500/20">
                DAILY_QUOTA: 2500_UNIT
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <button className="p-6 bg-slate-950 border border-slate-800 rounded-lg flex flex-col items-center gap-3 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group">
                <Utensils size={40} className="text-emerald-500 opacity-50 group-hover:opacity-100 group-hover:glow-emerald transition-all" />
                <span className="font-game text-xl tracking-widest">MEAL_LOG</span>
              </button>
              <button className="p-6 bg-slate-950 border border-slate-800 rounded-lg flex flex-col items-center gap-3 hover:border-yellow-500/50 hover:bg-slate-900 transition-all group">
                <Zap size={40} className="text-yellow-500 opacity-50 group-hover:opacity-100 group-hover:glow-yellow transition-all" />
                <span className="font-game text-xl tracking-widest">SNACK_REFUEL</span>
              </button>
            </div>

            <div className="mt-12">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                <ScrollText size={14} /> RECENT_LAB_ENTRIES
              </h4>
              <div className="space-y-3">
                {[
                  { name: 'OATMEAL_COMPLEX', cal: 420, time: '08:00_HRS', type: 'CORE_FUEL' },
                  { name: 'PROTEIN_SYNTH', cal: 580, time: '13:00_HRS', type: 'REPAIR_KIT' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-slate-950 border-l-2 border-emerald-500/50 rounded-r-lg group hover:bg-slate-900 transition-all">
                    <div>
                      <div className="text-xs text-slate-500 font-bold mb-1">{item.type} // {item.time}</div>
                      <div className="font-game text-xl tracking-wider text-slate-200">{item.name}</div>
                    </div>
                    <div className="text-right">
                       <div className="text-2xl font-game text-emerald-400 tracking-tighter">{item.cal} <span className="text-[10px]">UNIT</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {recipe && (
            <div className="bg-emerald-950/20 border-2 border-emerald-500/50 p-10 rounded-xl animate-in zoom-in-95 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 p-6 opacity-20">
                  <Heart size={80} className="text-emerald-500 fill-emerald-500" />
                </div>
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.4em] mb-2">SCHEMATIC_LOADED</div>
                <h3 className="text-4xl font-game text-emerald-100 mb-2 tracking-widest">{recipe.name}</h3>
                
                <div className="flex gap-6 text-[10px] font-bold text-slate-400 mb-10 border-b border-slate-800 pb-4 uppercase tracking-widest">
                  <span className="bg-emerald-500 text-slate-900 px-3 py-1 rounded">ACTIVE_BUFF: {recipe.buff}</span>
                  <span className="flex items-center gap-2"><Scale size={14}/> {recipe.calories} ENERGY_UNITS</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> REQUIRED_REAGENTS
                    </h4>
                    <ul className="space-y-3">
                      {recipe.ingredients.map((ing: string, i: number) => (
                        <li key={i} className="text-sm font-bold text-slate-300 flex gap-3">
                          <span className="text-emerald-500 text-xs">//</span> {ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-end">
                    <button className="py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-game text-2xl tracking-[0.3em] rounded transition-all shadow-lg glow-emerald">
                      SYNTHESIZE (+50 XP)
                    </button>
                  </div>
                </div>
            </div>
          )}
        </div>

        {/* AI Buff Advisor Sidebar */}
        <div className="space-y-8">
          <div className="bg-slate-900/80 border border-indigo-500/20 rounded-xl p-8 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-2">
              <h3 className="text-xl font-game tracking-widest flex items-center gap-2 uppercase">
                <Sparkles size={18} className="text-indigo-400" /> Buff_Advisor.AI
              </h3>
              <button onClick={fetchTips} disabled={loadingTips} className="text-[10px] font-bold text-indigo-400 hover:underline disabled:opacity-30">RESCAN</button>
            </div>
            
            <div className="space-y-6">
              {loadingTips ? (
                <div className="space-y-4">
                   {[1,2,3].map(i => <div key={i} className="h-24 bg-slate-800/50 rounded animate-pulse border border-slate-800"/>)}
                </div>
              ) : tips.map((tip, i) => (
                <div key={i} className="relative group p-4 bg-slate-950 border border-slate-800 rounded-lg hover:border-indigo-500/50 transition-all">
                  <div className="text-[10px] font-bold text-indigo-400 mb-2 tracking-widest">ENHANCEMENT_{i+1}</div>
                  <div className="font-game text-lg tracking-wider text-slate-200 group-hover:text-indigo-200 mb-1">{tip.title}</div>
                  <p className="text-xs text-slate-500 leading-relaxed italic italic">"{tip.description}"</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-950/30 to-slate-900 border border-indigo-500/30 rounded-xl p-8 text-center space-y-6 relative overflow-hidden group">
             <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="w-20 h-20 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shadow-lg glow-indigo mx-auto relative z-10">
               <ShoppingBag size={40} className="text-indigo-400" />
             </div>
             <div className="relative z-10">
               <h4 className="font-game text-2xl tracking-[0.2em]">ARMORY_STORE</h4>
               <p className="text-xs font-bold text-slate-500 uppercase mt-1">Acquire elite augmentations</p>
             </div>
             <button className="w-full py-4 bg-white text-slate-950 font-game text-xl tracking-[0.2em] rounded hover:bg-indigo-50 transition-all relative z-10">
               ACCESS_MARKET
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
