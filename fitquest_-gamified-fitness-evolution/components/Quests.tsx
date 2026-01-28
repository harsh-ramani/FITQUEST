
import React, { useState } from 'react';
import { Quest, Achievement } from '../types';
import { Trophy, Target, Calendar, Lock, CheckCircle, Star } from 'lucide-react';

interface QuestsProps {
  quests: Quest[];
  achievements: Achievement[];
}

const Quests: React.FC<QuestsProps> = ({ quests, achievements }) => {
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly' | 'achievements'>('daily');

  const dailyQuests = quests.filter(q => q.type === 'daily');
  const weeklyQuests = quests.filter(q => q.type === 'weekly');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h2 className="text-3xl font-bold">The Quest Board</h2>
        <p className="text-slate-400">Complete challenges to earn glory and loot.</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 p-1.5 bg-slate-900 rounded-2xl w-fit">
        {[
          { id: 'daily', label: 'Daily', icon: Target },
          { id: 'weekly', label: 'Weekly', icon: Calendar },
          { id: 'achievements', label: 'Achievements', icon: Trophy },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'daily' && dailyQuests.map(quest => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
        {activeTab === 'weekly' && weeklyQuests.map(quest => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
        {activeTab === 'achievements' && achievements.map(achievement => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
};

// Use React.FC to ensure the component accepts the standard 'key' prop when rendered in lists
const QuestCard: React.FC<{ quest: Quest }> = ({ quest }) => (
  <div className={`bg-slate-900 border rounded-3xl p-6 flex flex-col gap-4 relative overflow-hidden transition-all ${
    quest.completed ? 'border-emerald-500/30' : 'border-slate-800 hover:border-indigo-500/50'
  }`}>
    {quest.completed && (
      <div className="absolute top-4 right-4 text-emerald-500">
        <CheckCircle size={24} />
      </div>
    )}
    <div className="flex-1">
      <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">{quest.type} Mission</div>
      <h3 className="text-xl font-bold">{quest.title}</h3>
      <p className="text-sm text-slate-400 mt-2">{quest.description}</p>
    </div>
    <div className="flex justify-between items-center pt-4 border-t border-slate-800">
      <div className="flex gap-4">
        <div className="text-xs font-bold">
          <span className="text-indigo-400">+{quest.rewardXp}</span> XP
        </div>
        <div className="text-xs font-bold">
          <span className="text-yellow-500">+{quest.rewardCurrency}</span> Credits
        </div>
      </div>
      {!quest.completed && (
        <button className="px-4 py-1.5 bg-indigo-500 rounded-lg text-xs font-bold hover:bg-indigo-600 transition-colors">
          CLAIM
        </button>
      )}
    </div>
  </div>
);

// Use React.FC to ensure the component accepts the standard 'key' prop when rendered in lists
const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => (
  <div className={`bg-slate-900 border rounded-3xl p-6 flex flex-col items-center text-center gap-3 relative overflow-hidden transition-all ${
    achievement.unlocked ? 'border-indigo-500/30' : 'border-slate-800 opacity-60'
  }`}>
    {!achievement.unlocked && <Lock className="absolute top-4 right-4 text-slate-600" size={18} />}
    <div className={`text-5xl mb-2 transition-transform duration-500 ${achievement.unlocked ? 'scale-110 drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'grayscale'}`}>
      {achievement.icon}
    </div>
    <h3 className="text-lg font-bold">{achievement.title}</h3>
    <p className="text-xs text-slate-500">{achievement.description}</p>
    {achievement.unlocked && (
      <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
        <Star size={12} fill="currentColor" /> Unlocked
      </div>
    )}
  </div>
);

export default Quests;
