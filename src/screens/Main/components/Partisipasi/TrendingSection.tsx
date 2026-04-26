import { ArrowUp } from 'lucide-react';
import { MOCK_TRENDING } from '../../../../constants/partisipasiData';

export function TrendingSection() {
  return (
    <div className="flex flex-col gap-4 pb-12">
      {MOCK_TRENDING.map((trend) => (
        <div key={trend.rank} className="p-6 rounded-[28px] bg-white/5 border border-white/5 flex gap-4 items-center">
           <div className="flex flex-col items-center justify-center shrink-0 w-10">
             <ArrowUp size={24} className={trend.rank <= 3 ? 'text-red-500' : 'text-white/20'} />
             <span className="text-xs font-black mt-1">{trend.upvotes}</span>
           </div>
           <div className="flex-1 min-w-0 pr-2">
              <p className="text-base font-bold leading-tight mb-2">{trend.text}</p>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                 <span className="text-white/30">{trend.proposer}</span>
                 <span className="text-white/10">•</span>
                 <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded">{trend.ruu}</span>
              </div>
           </div>
           <span className="font-display font-black text-3xl italic text-white/5 shrink-0 select-none">
             #{trend.rank}
           </span>
        </div>
      ))}
    </div>
  );
}
