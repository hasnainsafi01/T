import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles, Heart, Star, Moon } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef(null);
  const titleLettersRef = useRef([]);
  const subtextRef = useRef(null);
  const heartCanvasRef = useRef(null);

  const titleText = "Happy Birthday Tamanna 💕";
  const duaText = "May Allah bless your life with endless happiness, success and beautiful moments. 🤍";

  // Canvas floating hearts and glowing light rays engine
  useEffect(() => {
    const canvas = heartCanvasRef.current;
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

    // Floating items
    const floatingElements = Array.from({ length: 45 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 14 + 6,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI * 2,
      isHeart: Math.random() > 0.4
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      floatingElements.forEach((el) => {
        el.y -= el.speedY;
        el.x += Math.sin(el.pulse) * 0.4;
        el.pulse += 0.02;

        if (el.y < -30) {
          el.y = h + 30;
          el.x = Math.random() * w;
        }

        ctx.save();
        ctx.globalAlpha = el.opacity * (0.8 + Math.sin(el.pulse) * 0.2);

        if (el.isHeart) {
          // Draw heart particle
          ctx.translate(el.x, el.y);
          ctx.scale(el.size / 20, el.size / 20);
          ctx.fillStyle = '#f472b6';
          ctx.shadowColor = '#db2777';
          ctx.shadowBlur = 12;

          ctx.beginPath();
          for (let t = 0; t <= Math.PI * 2; t += 0.1) {
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            if (t === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.fill();
        } else {
          // Sparkle circle particle
          ctx.fillStyle = '#fef08a';
          ctx.shadowColor = '#d4af37';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(el.x, el.y, el.size / 4, 0, Math.PI * 2);
          ctx.fill();
        }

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

  // GSAP Kinetic Text Staggered Letter Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered letters reveal
      gsap.fromTo(
        titleLettersRef.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.5,
          rotateX: -90
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 1.1,
          stagger: 0.04,
          ease: 'back.out(1.7)',
          delay: 0.2
        }
      );

      // Subtitle dua reveal
      gsap.fromTo(
        subtextRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 1.6 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 py-16 text-center overflow-hidden bg-gradient-to-b from-pink-50 via-pink-100/50 to-pink-50"
    >
      {/* Background Interactive Particle Canvas */}
      <canvas ref={heartCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Decorative Floating Luxury Orbs */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-pink-300/20 blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-rose-400/20 blur-3xl animate-pulse-glow pointer-events-none" />

      {/* Hero Content Wrapper */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-md border border-pink-200/80 shadow-md animate-float">
          <Sparkles className="w-4 h-4 text-pink-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs font-semibold tracking-widest text-pink-800 uppercase font-sans">
            Special Birthday Celebration 🌸
          </span>
          <Sparkles className="w-4 h-4 text-pink-600 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        {/* Title: Happy Birthday Tamanna 💕 */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-pink-950 leading-tight my-2 drop-shadow-sm flex flex-wrap justify-center gap-x-[0.2em]">
          {titleText.split('').map((char, index) => (
            <span
              key={index}
              ref={(el) => (titleLettersRef.current[index] = el)}
              className={
                char === '💕'
                  ? 'inline-block text-pink-500 transform hover:scale-125 transition-transform cursor-default'
                  : char === ' '
                  ? 'inline-block w-4'
                  : 'inline-block text-gradient-rose font-serif drop-shadow-md'
              }
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Islamic Dua Subtitle */}
        <div ref={subtextRef} className="max-w-2xl px-6 py-5 rounded-2xl bg-white/50 backdrop-blur-lg border border-white/80 shadow-xl">
          <div className="flex items-center justify-center gap-2 mb-2 text-rose-500">
            <Moon className="w-4 h-4" />
            <Star className="w-4 h-4" />
            <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
          </div>
          <p className="font-serif text-lg sm:text-xl md:text-2xl text-pink-950/90 leading-relaxed font-medium italic">
            "{duaText}"
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex flex-col items-center gap-2 opacity-80 animate-bounce">
          <span className="text-xs uppercase tracking-widest font-sans text-pink-800 font-semibold">
            Scroll for Magic ✨
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-pink-400/80 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-pink-500 rounded-full animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
}
