import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Lock, Paperclip, Camera, Send, Bot, ShieldCheck } from 'lucide-react';
import { findBestResponse } from '../../../../constants/aiDatabase';

export function ChatScreen({ consultant, onBack }: { consultant: any, onBack: () => void }) {
   const isAI = consultant.isAI;
   const themeColor = isAI ? 'emerald' : 'blue';
   const themeBg = isAI ? 'from-emerald-900/40 via-[#0a1a15] to-[#050f0c]' : 'from-blue-900/40 via-[#0a101a] to-[#05080f]';
   const bubbleColor = isAI ? 'bg-emerald-600/20 border-emerald-500/20' : 'bg-white/10 border-white/5';
   const primaryColor = isAI ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-blue-600 hover:bg-blue-500';

   const [messages, setMessages] = useState([
     { id: '1', sender: 'user', text: 'Halo, saya mengalami masalah hukum dan butuh arahan.', time: '10:42 AM' },
     { id: '2', sender: 'consultant', text: isAI ? 'Halo, saya Lexara AI. Silakan ceritakan kronologi masalah hukum yang Anda hadapi. Saya akan mencoba mencarikan dasar hukum yang relevan berdasarkan database UU kami.' : 'Halo, selamat datang. Saya siap membantu Anda. Silakan ceritakan masalahnya secara detail, kerahasiaan Anda terjamin.', time: '10:45 AM' }
   ]);
   const [inputValue, setInputValue] = useState('');
   const scrollRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
     if (scrollRef.current) {
       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
     }
   }, [messages]);

   const handleSend = () => {
     if (!inputValue.trim()) return;
     const userMsg = { id: Date.now().toString(), sender: 'user', text: inputValue, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
     setMessages(prev => [...prev, userMsg]);
     setInputValue('');

     if (isAI) {
       setTimeout(() => {
         const aiResponse = findBestResponse(userMsg.text);
         const botMsg = { id: (Date.now() + 1).toString(), sender: 'consultant', text: aiResponse, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
         setMessages(prev => [...prev, botMsg]);
       }, 600);
     } else {
       setTimeout(() => {
         const autoReply = { id: (Date.now() + 1).toString(), sender: 'consultant', text: 'Baik, saya memahami situasinya. Mohon tunggu sebentar, saya sedang menelaah berkas dan akan segera memberikan Legal Advice terkait kasus ini.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
         setMessages(prev => [...prev, autoReply]);
       }, 1500);
     }
   };

   return (
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className={`fixed inset-0 z-[100] flex flex-col bg-gradient-to-b ${themeBg}`}>
         {/* Decorative Blur */}
         <div className={`absolute top-0 left-0 w-full h-64 bg-${themeColor}-500/20 blur-[100px] pointer-events-none`} />

         {/* Header */}
         <div className="bg-white/[0.02] backdrop-blur-3xl border-b border-white/10 px-4 py-4 flex items-center gap-3 relative z-10 isolate pt-12 shadow-lg">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"><ArrowLeft size={18}/></button>
            
            <div className={`w-12 h-12 rounded-full overflow-hidden border border-white/20 shrink-0 relative flex items-center justify-center bg-${themeColor}-950`}>
               {isAI ? <Bot size={24} className={`text-${themeColor}-400`} /> : <img src={consultant.image} alt="C" className="w-full h-full object-cover"/>}
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-[#111] rounded-full" />
            </div>
            
            <div className="flex-1 overflow-hidden">
               <h3 className="font-black font-display text-base tracking-tight truncate flex items-center gap-1.5">
                 {consultant.name}
                 {isAI && <ShieldCheck size={14} className="text-emerald-400" />}
               </h3>
               <div className={`flex items-center gap-1.5 text-[10px] text-${themeColor}-300 font-bold tracking-widest uppercase`}>
                 {consultant.specialty || 'Hukum Ketenagakerjaan'}
               </div>
            </div>
            
            <div className={`px-2 py-1 bg-${themeColor}-500/10 rounded-lg border border-${themeColor}-500/20 flex gap-1 items-center shadow-inner`}>
               <Lock size={10} className={`text-${themeColor}-400`}/>
               <span className={`text-[8px] font-black text-${themeColor}-400 uppercase tracking-widest`}>E2E Aman</span>
            </div>
         </div>

         {/* Chat Area */}
         <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 relative z-10 w-full max-w-lg mx-auto hide-scrollbar scroll-smooth">
            <div className="flex justify-center">
               <div className={`px-4 py-3 glass-panel bg-white/5 border-${themeColor}-500/20 rounded-2xl flex flex-col items-center gap-2 max-w-[85%] shadow-xl backdrop-blur-md`}>
                  <ShieldCheck size={20} className={`text-${themeColor}-400`} />
                  <span className="text-[10px] font-medium text-white/70 text-center leading-relaxed">
                     {isAI ? 'Lexara AI memberikan panduan awal berdasarkan UU. Bukan pengganti legal advice resmi.' : 'Konsultasi ini dilindungi kerahasiaan. Untuk kasus lanjut, data dapat diteruskan ke LBH.'}
                  </span>
               </div>
            </div>

            <AnimatePresence>
               {messages.map((msg) => (
                 <motion.div 
                   key={msg.id}
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                 >
                   <div className={`px-4 py-3.5 max-w-[85%] text-sm font-medium leading-relaxed font-body shadow-lg border backdrop-blur-md whitespace-pre-wrap ${
                     msg.sender === 'user' 
                       ? `${primaryColor} text-white rounded-[24px] rounded-tr-md border-white/10` 
                       : `glass-panel ${bubbleColor} rounded-[24px] rounded-tl-md`
                   }`}>
                      {msg.text}
                   </div>
                   <span className={`text-[9px] font-bold text-white/40 tracking-widest ${msg.sender === 'user' ? 'mr-2' : 'ml-2'}`}>{msg.time}</span>
                 </motion.div>
               ))}
            </AnimatePresence>
         </div>

         {/* Input Area */}
         <div className="p-4 py-6 bg-white/[0.02] backdrop-blur-3xl border-t border-white/5 relative z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 max-w-lg mx-auto bg-black/40 p-1.5 rounded-full border border-white/10">
               <div className="flex gap-1 pl-1">
                  <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full text-white/40 transition-colors"><Paperclip size={18}/></button>
                  <button className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-full text-white/40 transition-colors"><Camera size={18}/></button>
               </div>
               <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isAI ? "Tanya masalah hukummu..." : "Ketik pesan untuk konsultan..."} 
                  className="flex-1 bg-transparent border-none py-2 px-3 text-sm font-medium text-white focus:outline-none placeholder:text-white/30" 
               />
               <button onClick={handleSend} className={`w-10 h-10 rounded-full ${primaryColor} flex items-center justify-center text-white shrink-0 shadow-lg transition-transform hover:scale-105 active:scale-95`}>
                  <Send size={16} className="ml-0.5" />
               </button>
            </div>
            <div className="text-center mt-3">
               <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/20">Didukung oleh Lexara Altar Keadilan</span>
            </div>
         </div>
      </motion.div>
   );
}
