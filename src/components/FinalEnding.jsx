import React, { useEffect, useRef } from 'react';
import { Heart, Sparkles, RotateCcw, Moon, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalEnding({ onReplayIntro }) {
  const endingCanvasRef = useRef(null);

  // Trigger continuous soft confetti burst when reaching ending section
  useEffect(() => {
    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#db2777', '#fef08a']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#db2777', '#fef08a']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  // Background floating hearts & petals canvas
  useEffect(() => {
    const canvas = endingCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let w = (canvas.width = canvas.parentElement.offsetWidth);
    let h = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      w = canvas.width = canvas.parentElement.offsetWidth;
      h = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const elements = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 12 + 6,
      speedY: Math.random() * 0.7 + 0.3,
      pulse: Math.random() * Math.PI * 2,
      color: ['#f472b6', '#db2777', '#fb7185', '#fef08a'][Math.floor(Math.random() * 4)]
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      elements.forEach((el) => {
        el.y -= el.speedY;
        el.pulse += 0.02;

        if (el.y < -20) {
          el.y = h + 20;
          el.x = Math.random() * w;
        }

        ctx.save();
        ctx.translate(el.x, el.y);
        ctx.scale(el.size / 20, el.size / 20);
        ctx.fillStyle = el.color;
        ctx.shadowColor = el.color;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = 0.6 + Math.sin(el.pulse) * 0.3;

        // Draw Heart
        ctx.beginPath();
        for (let t = 0; t <= Math.PI * 2; t += 0.1) {
          const x = 16 * Math.pow(Math.sin(t), 3);
          const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          if (t === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.fill();

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const triggerConfettiExplosion = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff758c', '#ff7eb3', '#f43f5e', '#ec4899', '#fef08a']
    });
  };

  return (
    <footer className="relative min-h-[80vh] w-full flex flex-col items-center justify-center py-20 px-4 text-center overflow-hidden bg-gradient-to-b from-pink-50 via-pink-100/80 to-pink-200/50 border-t border-pink-200">
      
      {/* Canvas Background */}
      <canvas ref={endingCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Decorative Light Rays */}
      <div className="absolute w-96 h-96 rounded-full bg-pink-300/30 blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Ending Content Card */}
      <div className="relative z-10 max-w-2xl w-full mx-auto flex flex-col items-center gap-8">
        
        {/* Islamic Decorative Moon & Star Icon Header */}
        <div className="flex items-center gap-3 text-pink-600">
          <Moon className="w-6 h-6 animate-pulse" />
          <Star className="w-5 h-5 fill-pink-500 text-pink-500" />
          <Heart className="w-6 h-6 fill-pink-600 text-pink-600 animate-bounce" />
        </div>

        {/* Center Text: May Allah Bless You Always 🤲❤️ */}
        <div className="glass-card p-8 sm:p-12 w-full shadow-2xl border border-white/80">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-pink-950 leading-tight mb-4">
            May Allah Bless You Always 🤲❤️
          </h2>
          
          <p className="font-serif italic text-lg sm:text-xl text-pink-900/90 font-medium">
            May your heart always be filled with joy, peace, and divine blessings.
          </p>

          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto my-6" />

          {/* Subtext: With Best Wishes From Hasnain 💕 */}
          <div className="mt-4">
            <span className="text-xs uppercase tracking-widest text-pink-700/80 font-semibold font-sans block mb-1">
              Crafted With Love & Prayers
            </span>
            <p className="font-script text-4xl sm:text-5xl text-rose-600 font-medium drop-shadow-sm">
              With Best Wishes From Hasnain 💕
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          
          {/* Confetti Trigger */}
          <button
            onClick={triggerConfettiExplosion}
            className="btn-luxury"
          >
            <Sparkles className="w-4 h-4" />
            <span>Celebrate Again 🎉</span>
          </button>

          {/* Replay Opening Intro */}
          <button
            onClick={onReplayIntro}
            className="btn-glass flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4 text-pink-700" />
            <span>Replay Heart Arrow Scene 🎬</span>
          </button>

        </div>

        {/* Footer Credit */}
        <p className="text-xs text-pink-800/70 font-sans tracking-wider mt-8">
          © 2026 Tamanna's Luxury Birthday Experience • Designed with 💕
        </p>

      </div>
    </footer>
  );
}
