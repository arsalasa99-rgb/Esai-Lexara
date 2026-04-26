import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { TrendingUp, MessageSquare, Flame } from 'lucide-react';
import { PollingSection } from './PollingSection';
import { ForumSection } from './ForumSection';
import { TrendingSection } from './TrendingSection';

export function SuaraRakyat() {
  const [subTab, setSubTab] = useState<'polling'|'forum'|'trending'>('polling');

  return (
    <div className="pt-6">
      <div className="flex gap-3 mb-8 overflow-x-auto hide-scrollbar pb-2 px-1">
         {[
           { id: 'polling', label: 'Polling Aktif', icon: TrendingUp },
           { id: 'forum', label: 'Forum Diskusi', icon: MessageSquare },
           { id: 'trending', label: 'Aspirasi Trending', icon: Flame }
         ].map((t) => (
            <button 
              key={t.id} 
              onClick={() => setSubTab(t.id as any)} 
              className={`flex flex-shrink-0 items-center gap-2 px-5 py-3.5 rounded-[20px] text-xs font-black font-rounded transition-all duration-300 ${subTab === t.id ? 'bg-white text-red-950 shadow-[0_8px_24px_rgba(255,255,255,0.2)]' : 'bg-white/10 text-white/80 border border-white/20'}`}
            >
               <t.icon size={16} />
               {t.label}
            </button>
         ))}
      </div>

      <AnimatePresence mode="wait" layout>
         {subTab === 'polling' && <PollingSection key="p" />}
         {subTab === 'forum' && <ForumSection key="f" />}
         {subTab === 'trending' && <TrendingSection key="t" />}
      </AnimatePresence>
    </div>
  );
}
