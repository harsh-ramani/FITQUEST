
import React, { useState } from 'react';
import { Routine } from '../types';
import { Play, Plus, Sparkles, Clock, Target, Swords, Shield, AlertTriangle } from 'lucide-react';
import { generateWorkoutPlan } from '../services/gemini';

interface WorkoutsProps {
  routines: Routine[];
}

const Workouts: React.FC<WorkoutsProps> = ({ routines }) => {
  const [loading, setLoading] = useState(false);
  const [aiRoutine, setAiRoutine] = useState<any>(null);

  const handleAiGenerate = async () => {
    setLoading(true);
    const result = await generateWorkoutPlan(5, 'Full Body');
    setAiRoutine(result);
    setLoading(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-[0.2em] uppercase mb-1">
             <Swords size={14} /> Training Grounds
          </div>
          <h2 className="text-5xl font-game tracking-wider text-slate-100">MISSION_SELECT</h2>
          <p className="text-slate-500 uppercase text-xs font-bold mt-2 tracking-widest">Select an engagement to increase avatar rank.</p>
        </div>
        <button 
          onClick={handleAiGenerate}
          disabled={loading}
          className="group relative flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded font-game text-xl tracking-widest shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all disabled:opacity-50 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          {loading ? 'CALCULATING...' : <><Sparkles size={20} className="animate-pulse" /> GENERATE_PROCEDURAL_QUEST</>}
        </button>
      </div>

      {aiRoutine && (
        <div className="bg-indigo-950/40 border-2 border-indigo-500/50 p-8 rounded-lg animate-in zoom-in-95 relative overflow-hidden backdrop-blur-md">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -mr-32 -mt-32"></div>
           <div className="flex justify-between items-start mb-6 relative z-10">
             <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-[0.3em]">
               <Shield size={16} className="text-indigo-400" /> SPECIAL_ASSIGNMENT_IDENTIFIED
             </div>
             <button onClick={() => setAiRoutine(null)} className="text-slate-500 hover:text-white font-game text-2xl">&times;</button>
           </div>
           
           <h3 className="text-4xl font-game text-indigo-200 mb-4 tracking-widest drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]">{aiRoutine.name}</h3>
           
           <div className="flex flex-wrap gap-6 mb-8 text-xs font-bold uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded border border-slate-800"><Clock size={14} className="text-indigo-400"/> {aiRoutine.duration}</span>
              <span className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-yellow-500"><Target size={14}/> EPIC_REWARDS_DETECTED</span>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
             {aiRoutine.exercises.map((ex: string, i: number) => (
               <div key={i} className="flex items-center gap-4 bg-slate-900/60 p-4 rounded border border-indigo-500/20 group hover:border-indigo-500 transition-colors">
                 <span className="font-game text-2xl text-indigo-500 opacity-50 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                 <span className="text-sm font-bold uppercase text-slate-200">{ex}</span>
               </div>
             ))}
           </div>
           
           <button className="w-full py-5 bg-indigo-500 text-white font-game text-2xl tracking-[0.3em] rounded hover:bg-indigo-400 transition-all shadow-lg glow-indigo group">
             <div className="flex items-center justify-center gap-3">
               <Play size={24} fill="currentColor" /> INITIATE_DEPLOYMENT
             </div>
           </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {routines.map(routine => (
          <div key={routine.id} className="bg-slate-900/80 border border-slate-800 rounded-none p-0 flex flex-col hover:border-indigo-500/50 transition-all group relative overflow-hidden">
            {/* Mission Image HUD */}
            <div className="h-48 bg-slate-800 relative overflow-hidden">
              <img src={`https://picsum.photos/seed/${routine.id}/600/400`} alt={routine.name} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent"></div>
              
              <div className="absolute top-4 left-4">
                 <span className={`text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest border ${
                   routine.difficulty === 'Easy' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 
                   routine.difficulty === 'Medium' ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-rose-500/10 border-rose-500 text-rose-400'
                 }`}>
                   THREAT_LVL: {routine.difficulty}
                 </span>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <h3 className="text-2xl font-game tracking-widest leading-none drop-shadow-lg">{routine.name}</h3>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">XP_YIELD</span>
                  <span className="text-xl font-game text-indigo-100 tracking-tighter">+{routine.exercises.length * 50}</span>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col gap-6">
              <div className="flex items-center gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                <span className="flex items-center gap-1"><Clock size={12} className="text-indigo-400"/> {routine.duration}</span>
                <span className="flex items-center gap-1"><Target size={12} className="text-indigo-400"/> {routine.exercises.length} PHASES</span>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-3">MISSION_INTEL</div>
                <div className="grid grid-cols-2 gap-2">
                  {routine.exercises.slice(0, 4).map((ex, i) => (
                    <div key={i} className="text-[10px] bg-slate-950/50 border border-slate-800 p-2 rounded text-slate-400 font-bold truncate">
                       PHASE_0{i+1}: {ex}
                    </div>
                  ))}
                </div>
              </div>

              <button className="mt-auto w-full py-4 bg-slate-800 border-b-2 border-slate-700 font-game text-xl tracking-[0.2em] text-slate-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-400 transition-all group-hover:glow-indigo">
                ENGAGE_MISSION
              </button>
            </div>
          </div>
        ))}
        
        <button className="bg-slate-950/50 border-2 border-dashed border-slate-800 rounded-none p-8 flex flex-col items-center justify-center gap-6 hover:bg-indigo-500/5 hover:border-indigo-500/40 transition-all text-slate-600 hover:text-indigo-400 group">
          <div className="w-16 h-16 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center group-hover:scale-110 transition-transform group-hover:border-indigo-500/50">
            <Plus size={40} className="group-hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
          </div>
          <div className="text-center">
            <div className="font-game text-2xl tracking-[0.2em] mb-1">CRAFT_ROUTINE</div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Architect custom training simulation</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Workouts;
