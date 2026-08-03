import React, { useEffect, useRef } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function MagicalHeartTree() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let w = (canvas.width = canvas.parentElement.offsetWidth);
    let h = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      w = canvas.width = canvas.parentElement.offsetWidth;
      h = canvas.height = canvas.parentElement.offsetHeight;
      initTree();
    };
    window.addEventListener('resize', handleResize);

    // Heart Leaves & Petals Data
    let leaves = [];
    let petals = [];
    let glowOrbs = [];

    const drawHeart = (context, x, y, size, color, rotation = 0) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.scale(size / 15, size / 15);
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = 8;

      context.beginPath();
      for (let t = 0; t <= Math.PI * 2; t += 0.1) {
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        if (t === 0) context.moveTo(hx, hy);
        else context.lineTo(hx, hy);
      }
      context.fill();
      context.restore();
    };

    const initTree = () => {
      leaves = [];
      petals = [];
      glowOrbs = [];

      const centerX = w / 2;
      const centerY = h * 0.42;
      const crownRadius = Math.min(w * 0.38, 220);

      // Generate 450+ heart leaves arranged to form a massive heart canopy
      for (let i = 0; i < 480; i++) {
        // Parametric Heart canopy distribution
        const t = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * crownRadius;
        
        // Shape canopy in heart parametric outline
        const heartX = 16 * Math.pow(Math.sin(t), 3);
        const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        const lx = centerX + (heartX / 16) * r * (0.85 + Math.random() * 0.3);
        const ly = centerY + (heartY / 16) * r * (0.85 + Math.random() * 0.3);

        const pinkShades = [
          '#ff758c', '#ff7eb3', '#f43f5e', '#ec4899', 
          '#f472b6', '#fb7185', '#fda4af', '#f43f5e'
        ];

        leaves.push({
          x: lx,
          y: ly,
          baseX: lx,
          baseY: ly,
          size: Math.random() * 8 + 6,
          color: pinkShades[Math.floor(Math.random() * pinkShades.length)],
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.03 + 0.015,
          rot: (Math.random() - 0.5) * 0.5
        });
      }

      // Generate 60 falling flower petals
      for (let i = 0; i < 60; i++) {
        petals.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * 10 + 6,
          vy: Math.random() * 1.2 + 0.6,
          vx: Math.random() * 0.8 - 0.4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.04,
          color: '#fb7185'
        });
      }

      // Glowing Firefly Light Orbs
      for (let i = 0; i < 35; i++) {
        glowOrbs.push({
          x: centerX + (Math.random() - 0.5) * crownRadius * 2,
          y: centerY + (Math.random() - 0.5) * crownRadius * 1.8,
          radius: Math.random() * 4 + 2,
          alpha: Math.random() * 0.8 + 0.2,
          pulse: Math.random() * Math.PI * 2
        });
      }
    };

    initTree();

    let time = 0;
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, w, h);

      const centerX = w / 2;
      const baseTreeY = h * 0.88;
      const trunkTopY = h * 0.45;

      // Draw Tree Trunk & Branch Roots
      ctx.save();
      const trunkGrad = ctx.createLinearGradient(centerX - 25, 0, centerX + 25, 0);
      trunkGrad.addColorStop(0, '#3b0764');
      trunkGrad.addColorStop(0.5, '#701a75');
      trunkGrad.addColorStop(1, '#4c0519');

      ctx.strokeStyle = trunkGrad;
      ctx.fillStyle = trunkGrad;
      ctx.lineWidth = 28;
      ctx.lineCap = 'round';

      // Main Trunk Curve
      ctx.beginPath();
      ctx.moveTo(centerX, baseTreeY);
      ctx.bezierCurveTo(
        centerX - 35, baseTreeY - 100,
        centerX + 35, trunkTopY + 80,
        centerX, trunkTopY
      );
      ctx.stroke();

      // Main Branch Split
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(centerX, trunkTopY + 40);
      ctx.quadraticCurveTo(centerX - 80, trunkTopY - 20, centerX - 120, trunkTopY - 60);
      ctx.moveTo(centerX, trunkTopY + 40);
      ctx.quadraticCurveTo(centerX + 80, trunkTopY - 20, centerX + 120, trunkTopY - 60);
      ctx.stroke();

      // Smaller Branches
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(centerX - 80, trunkTopY - 20);
      ctx.lineTo(centerX - 140, trunkTopY - 110);
      ctx.moveTo(centerX + 80, trunkTopY - 20);
      ctx.lineTo(centerX + 140, trunkTopY - 110);
      ctx.stroke();

      ctx.restore();

      // Render Floating Glowing Light Orbs
      glowOrbs.forEach((orb) => {
        orb.pulse += 0.03;
        const currentAlpha = 0.3 + Math.sin(orb.pulse) * 0.35;

        ctx.save();
        ctx.globalAlpha = currentAlpha;
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#f472b6';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Render 480+ Swaying Heart Leaves
      leaves.forEach((leaf) => {
        const swayX = Math.sin(time + leaf.phase) * 6;
        const swayY = Math.cos(time + leaf.phase * 0.8) * 4;

        drawHeart(
          ctx,
          leaf.baseX + swayX,
          leaf.baseY + swayY,
          leaf.size,
          leaf.color,
          leaf.rot + Math.sin(time + leaf.phase) * 0.1
        );
      });

      // Render Continuous Falling Flower Petals
      petals.forEach((p) => {
        p.y += p.vy;
        p.x += Math.sin(time + p.rot) * 1.2 + p.vx;
        p.rot += p.vRot;

        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.shadowColor = '#ec4899';
        ctx.shadowBlur = 6;
        
        // Petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.5, Math.PI / 4, 0, Math.PI * 2);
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

  return (
    <section className="relative min-h-[95vh] w-full flex flex-col items-center justify-between py-12 px-4 overflow-hidden bg-gradient-to-b from-pink-50 via-pink-100/60 to-pink-50 border-y border-pink-200/50">
      
      {/* Top Header */}
      <div className="relative z-10 text-center max-w-xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-pink-200 text-xs font-semibold tracking-wider text-pink-700 uppercase mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          Magical Heart Tree 🌸
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-pink-950">
          The Tree of Love & Blessings
        </h2>
      </div>

      {/* Main Interactive Canvas Stage */}
      <div className="relative w-full h-[580px] sm:h-[650px] my-4 flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      </div>

      {/* Elegant Handwritten Footer under Tree */}
      <div className="relative z-10 text-center pb-4">
        <h3 className="font-script text-4xl sm:text-6xl text-pink-600 drop-shadow-md hover:scale-105 transition-transform cursor-pointer">
          Happy Birthday Tamanna 💕
        </h3>
        <p className="font-serif italic text-pink-800/80 text-sm mt-1">
          Every heart leaf carries a silent prayer for your happiness 🤲
        </p>
      </div>

    </section>
  );
}
