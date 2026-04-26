import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export function SettingItem({ icon: Icon, title }: { icon: any, title: string }) {
   return (
      <motion.button whileHover={{ paddingLeft: '1.25rem' }} className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all text-left">
         <div className="flex items-center gap-3"><Icon size={16} className="text-white/50"/> <span className="text-xs font-bold font-rounded">{title}</span></div>
         <ChevronRight size={16} className="text-white/30" />
      </motion.button>
   );
}
