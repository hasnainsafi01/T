import React, { useState } from 'react';
import OpeningScene from './components/OpeningScene';
import HeroSection from './components/HeroSection';
import MagicalHeartTree from './components/MagicalHeartTree';
import BirthdayMessage from './components/BirthdayMessage';
import FinalEnding from './components/FinalEnding';
import { Heart, ArrowUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [showFloatingHearts, setShowFloatingHearts] = useState(false);

  const handleOpeningComplete = () => {
    setShowOpening(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayIntro = () => {
    setShowOpening(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendQuickHeart = () => {
    setShowFloatingHearts(true);
    confetti({
      particleCount: 35,
      spread: 70,
      origin: { y: 0.85 },
      colors: ['#ff758c', '#ff7eb3', '#f43f5e', '#ec4899', '#fef08a']
    });
    setTimeout(() => setShowFloatingHearts(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 text-pink-950 font-sans selection:bg-pink-300 selection:text-pink-950 relative">
      
      {/* 🎬 Opening Scene Animation Overlay */}
      {showOpening && (
        <OpeningScene onComplete={handleOpeningComplete} />
      )}

      {/* Main Luxury Birthday Experience */}
      <main className={`w-full transition-opacity duration-1000 ${showOpening ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        
        {/* 🎂 Hero Section */}
        <HeroSection />

        {/* 🌸 Magical Heart Tree */}
        <MagicalHeartTree />

        {/* 💌 Birthday Message Card */}
        <BirthdayMessage />

        {/* 🎉 Final Ending */}
        <FinalEnding onReplayIntro={handleReplayIntro} />

      </main>

      {/* Floating Interactive Controls (Only visible after intro) */}
      {!showOpening && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          
          {/* Quick Heart Burst Button */}
          <button
            onClick={handleSendQuickHeart}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-600 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all glow-pink-shadow"
            title="Send Hearts 💕"
          >
            <Heart className="w-6 h-6 fill-white" />
          </button>

          {/* Scroll To Top Button */}
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 text-pink-700 flex items-center justify-center shadow-md hover:bg-white hover:scale-110 active:scale-95 transition-all"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>

        </div>
      )}

    </div>
  );
}
