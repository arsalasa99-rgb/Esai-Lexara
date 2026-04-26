import { JudicialReview } from '../../../../constants/judicialData';

export function StatusBadge({ status }: { status: JudicialReview['status'] }) {
  const config = {
    'Sedang Diuji': { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
    'Dikabulkan': { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    'Ditolak': { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
    'Dikabulkan Sebagian': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  }[status];

  return (
    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${config.bg} ${config.text} ${config.border}`}>
      {status}
    </span>
  );
}
