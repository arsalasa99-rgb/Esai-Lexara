import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, User, Phone, MapPin, Scale, Check } from 'lucide-react';

interface AuthProps {
  onFinish: () => void;
}

export default function Auth({ onFinish }: AuthProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<'form' | 'otp'>('form');

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    onFinish();
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtp = () => {
    onFinish();
  };

  return (
    <div className="absolute inset-0 bg-black z-40 overflow-y-auto hide-scrollbar selection:bg-gold-400 selection:text-black">
      
      {/* Cinematic Backdrop Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay scale-110 grayscale-[0.5]"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=1080&auto=format&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-950/40 via-black/90 to-black" />
      </div>

      <div className="relative min-h-full w-full flex flex-col items-center px-6 pt-12 pb-24 z-10">
        {/* Floating Altar Logo */}
        <motion.div 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 relative"
        >
          <div className="absolute inset-[-40px] bg-maroon-500/20 blur-[60px] rounded-full" />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img 
              src="https://i.ibb.co.com/NgDnp0zF/Whats-App-Image-2026-04-23-at-10-58-00-removebg-preview.png" 
              alt="Logo" 
              className="w-36 h-36 object-contain drop-shadow-2xl" 
            />
          </motion.div>
        </motion.div>

        {/* High-End Glass Container */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-sm glass-panel border-white/10 rounded-[50px] shadow-[0_40px_80px_rgba(0,0,0,0.8)] p-8 relative overflow-hidden flex flex-col bg-white/[0.02]"
        >
          <div className="absolute top-0 left-[-100%] w-full h-[200%] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -rotate-45 animate-[shimmer_10s_infinite] pointer-events-none" />

          <AnimatePresence mode="wait">
            {step === 'otp' ? (
              <motion.div 
                key="otp-area"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <OtpScreen onVerify={handleOtp} onResend={() => {}} />
              </motion.div>
            ) : (
              <motion.div key="form-area" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Elite Segmented Tab */}
                <div className="flex p-1.5 bg-black/60 rounded-3xl border border-white/10 mb-10 relative shadow-inner">
                  <motion.div 
                    className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-gradient-to-br from-maroon-600 to-maroon-700 rounded-2xl shadow-[0_10px_20px_rgba(156,27,34,0.4)] border border-white/10"
                    animate={{ left: activeTab === 'login' ? '6px' : 'calc(50%)' }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                  <button 
                    className={`flex-1 py-3.5 text-[11px] font-black font-rounded z-10 transition-all duration-300 tracking-widest ${activeTab === 'login' ? 'text-white' : 'text-white/30'}`} 
                    onClick={() => setActiveTab('login')}
                  >
                    SIGN IN
                  </button>
                  <button 
                    className={`flex-1 py-3.5 text-[11px] font-black font-rounded z-10 transition-all duration-300 tracking-widest ${activeTab === 'register' ? 'text-white' : 'text-white/30'}`} 
                    onClick={() => setActiveTab('register')}
                  >
                    SIGN UP
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    {activeTab === 'login' ? (
                      <form onSubmit={handleLogin} className="flex flex-col gap-5 text-left">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gold-400/80 uppercase tracking-[0.3em] pl-4">Digital Identity</label>
                          <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-gold-400 transition-colors" size={18} />
                            <input 
                              type="text" 
                              placeholder="Email or Citizen ID"
                              className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 pl-14 pr-4 text-xs font-bold text-white focus:border-gold-400 outline-none transition-all placeholder:text-white/20 shadow-inner"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gold-400/80 uppercase tracking-[0.3em] pl-4">Secure Key</label>
                          <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-gold-400 transition-colors" size={18} />
                            <input 
                              type={showPassword ? 'text' : 'password'} 
                              placeholder="Access Credentials"
                              className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 pl-14 pr-12 text-xs font-bold text-white focus:border-gold-400 outline-none transition-all placeholder:text-white/20 shadow-inner"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors">
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>

                        <button type="button" className="text-right text-[9px] font-black text-white/40 uppercase tracking-[0.2em] hover:text-gold-400 transition-colors">Emergency Access Recovery?</button>

                        <motion.button 
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }} 
                          type="submit" 
                          className="w-full py-5 bg-gradient-to-r from-maroon-600 to-maroon-500 rounded-2xl text-white text-[11px] font-black font-rounded tracking-[0.3em] shadow-[0_20px_40px_rgba(156,27,34,0.3)] mt-6 border border-white/10"
                        >
                          INITIALIZE SESSION
                        </motion.button>

                        <div className="flex items-center gap-4 my-6">
                          <div className="flex-1 h-px bg-white/10" />
                          <span className="text-[10px] font-black text-white/20">QUANTUM LINK</span>
                          <div className="flex-1 h-px bg-white/10" />
                        </div>

                        <div className="flex gap-4">
                           <button type="button" className="flex-1 h-14 glass-panel border-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all group">
                              <svg className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                           </button>
                           <button type="button" className="flex-1 h-14 glass-panel border-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all group">
                              <svg className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.04 1.52-.05 2.09-.969 3.935-.969 1.836 0 2.38.969 3.96.94 1.611-.027 2.646-1.464 3.64-2.91 1.144-1.674 1.617-3.298 1.64-3.385-.036-.016-3.176-1.218-3.21-4.86-.027-3.056 2.493-4.53 2.607-4.597-1.428-2.09-3.64-2.37-4.444-2.417-2.036-.12-3.882 1.094-4.518 1.094zm2.148-3.078c.813-.984 1.36-2.35 1.212-3.818-1.267.05-2.68.842-3.52 1.815-.75.87-1.356 2.261-1.187 3.699 1.424.11 2.68-.724 3.495-1.696z" /></svg>
                           </button>
                        </div>
                      </form>
                    ) : (
                      <form onSubmit={handleRegister} className="flex flex-col gap-4 text-left">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-gold-400/80 uppercase tracking-widest pl-4">Personal Profile</label>
                          <div className="flex flex-col gap-2">
                             <input type="text" placeholder="Full Name" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 px-5 text-xs font-bold text-white outline-none focus:border-gold-400 transition-all placeholder:text-white/20" required />
                             <input type="email" placeholder="Email Communication" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 px-5 text-xs font-bold text-white outline-none focus:border-gold-400 transition-all placeholder:text-white/20" required />
                             <input type="tel" placeholder="Mobile Number" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 px-5 text-xs font-bold text-white outline-none focus:border-gold-400 transition-all placeholder:text-white/20" required />
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <label className="text-[10px] font-black text-gold-400/80 uppercase tracking-widest pl-4">Security & Location</label>
                          <div className="flex flex-col gap-2">
                             <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 px-5 text-xs font-bold text-white/50 outline-none appearance-none" required defaultValue="">
                                <option value="" disabled className="bg-black">Select Province</option>
                                <option value="DKI Jakarta" className="bg-black text-white">DKI Jakarta</option>
                                <option value="Jawa Barat" className="bg-black text-white">Jawa Barat</option>
                                <option value="Bali" className="bg-black text-white">Bali</option>
                             </select>
                             <input type="password" placeholder="Create Secure Password" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 px-5 text-xs font-bold text-white outline-none focus:border-gold-400 transition-all placeholder:text-white/20" required />
                          </div>
                        </div>

                        <label className="flex items-start gap-4 mt-3 cursor-pointer group">
                          <div className="bg-black/60 p-0.5 rounded-md border border-white/10 mt-0.5 relative shrink-0">
                            <input type="checkbox" required className="opacity-0 absolute w-full h-full cursor-pointer z-10 peer" />
                            <div className="w-4.5 h-4.5 rounded-sm peer-checked:bg-gold-500 transition-all duration-300 flex items-center justify-center transform scale-90 peer-checked:scale-100">
                               <Check size={14} className="text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                            </div>
                          </div>
                          <span className="text-[11px] text-white/40 leading-relaxed font-bold group-hover:text-white/60 transition-colors">
                            I verify that I have read and accepted the <button type="button" className="text-gold-400/80 hover:text-gold-400 transition-colors">Citizen Protocols</button> and Data Privacy Acts.
                          </span>
                        </label>

                        <motion.button 
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }} 
                          type="submit" 
                          className="w-full py-5 bg-gold-400 rounded-2xl text-black text-[11px] font-black font-rounded tracking-[0.3em] shadow-[0_20px_40px_rgba(241,196,15,0.2)] mt-4"
                        >
                          CREATE CITIZEN CORE
                        </motion.button>
                      </form>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1 }}
          className="mt-16 text-[9px] text-white font-black font-rounded tracking-[0.5em] uppercase text-center"
        >
          © 2026 LEXARA CORP • IMMUTABLE JUSTICE
        </motion.p>
      </div>
    </div>
  );
}

function OtpScreen({ onVerify, onResend }: { onVerify: () => void, onResend: () => void }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleChange = (index: number, val: string) => {
    if(val.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if(val !== '' && index < 5) {
      document.getElementById(`otp-${index+1}`)?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-2">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full text-center">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-gold-400/30 shadow-[0_0_15px_rgba(241,196,15,0.15)]">
          <Mail size={24} className="text-gold-400" />
        </div>
        <h2 className="text-xl font-bold mb-2 font-display text-white">Verifikasi Email</h2>
        <p className="text-sm text-white/50 mb-6 font-body">Kami telah mengirimkan 6 digit kode OTP ke email Anda.</p>

        <div className="flex gap-2 justify-center mb-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              inputMode="numeric"
              className="w-10 h-12 bg-black/20 text-white rounded-xl backdrop-blur-sm text-center text-lg font-bold border border-white/20 focus:border-gold-400/50 focus:bg-white/10 font-mono transition-colors shadow-inner"
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !otp[i] && i > 0) {
                  document.getElementById(`otp-${i-1}`)?.focus();
                }
              }}
            />
          ))}
        </div>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onVerify} className="w-full py-4 rounded-[20px] bg-gradient-to-r from-maroon-600 to-red-500 font-bold tracking-wide shadow-[0_5px_20px_rgba(185,28,28,0.4)] border border-red-400/30 text-white mb-4 font-rounded relative overflow-hidden">
          <div className="absolute inset-0 bg-white/20 translate-y-[-100%] rounded-[20px] transition-transform duration-300 hover:translate-y-0" />
          <span className="relative z-10">Verifikasi OTP</span>
        </motion.button>

        <p className="text-xs text-white/50 font-body">
          Belum menerima kode? <button type="button" onClick={onResend} className="text-gold-400 font-bold font-rounded">Kirim ulang (60s)</button>
        </p>
      </motion.div>
    </div>
  );
}
