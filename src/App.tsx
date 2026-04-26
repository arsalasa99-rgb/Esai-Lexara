import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Splash from './screens/Splash';
import Onboarding from './screens/Onboarding';
import Auth from './screens/Auth';
import Personalize from './screens/Personalize';
import MainLayout from './screens/Main/MainLayout';

export type ScreenState = 'splash' | 'onboarding' | 'auth' | 'personalize' | 'main';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('splash');

  return (
    <>
      <div className="aurora-bg"></div>
      <div className="relative w-full h-[100dvh] overflow-hidden text-white font-body max-w-md mx-auto shadow-2xl bg-black/40 backdrop-blur-3xl">
        <AnimatePresence mode="wait">
          {currentScreen === 'splash' && <motion.div key="splash" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="h-full"><Splash onFinish={() => setCurrentScreen('onboarding')} /></motion.div>}
          {currentScreen === 'onboarding' && <motion.div key="onboarding" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="h-full"><Onboarding onFinish={() => setCurrentScreen('auth')} /></motion.div>}
          {currentScreen === 'auth' && <motion.div key="auth" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="h-full"><Auth onFinish={() => setCurrentScreen('personalize')} /></motion.div>}
          {currentScreen === 'personalize' && <motion.div key="personalize" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="h-full"><Personalize onFinish={() => setCurrentScreen('main')} /></motion.div>}
          {currentScreen === 'main' && <motion.div key="main" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="h-full"><MainLayout /></motion.div>}
        </AnimatePresence>
      </div>
    </>
  );
}
