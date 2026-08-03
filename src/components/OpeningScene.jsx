import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function OpeningScene({ onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [animationPhase, setAnimationPhase] = useState('beating'); // beating, arrow_approaching, impact, transitioning, complete
  const [showSkipBtn, setShowSkipBtn] = useState(false);

  useEffect(() => {
    // Show subtle skip button after 4 seconds just in case
    const skipTimer = setTimeout(() => setShowSkipBtn(true), 4000);
    return () => clearTimeout(skipTimer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Engine Variables
    let startTime = Date.now();
    let heartScale = 1;
    let cameraZoom = 1;
    let bgTransitionProgress = 0; // 0 = white, 1 = luxury pink
    let hitImpactOccurred = false;
    let bloomOpacity = 0;

    // Arrow parameters
    const arrow = {
      x: -200,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      length: width < 600 ? 120 : 180,
      speed: 0,
      active: false,
      visible: false
    };

    // Explosion particles
    const particles = [];
    const trailSparkles = [];

    // Helper: Parametric Heart Shape
    const drawHeartShape = (context, cx, cy, size, color, glowColor, glowBlur = 20) => {
      context.save();
      context.translate(cx, cy);
      context.scale(size, size);

      // Glow effect
      context.shadowColor = glowColor || '#f472b6';
      context.shadowBlur = glowBlur;

      context.beginPath();
      // Smooth parametric heart formula
      for (let t = 0; t <= Math.PI * 2; t += 0.03) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        if (t === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();

      // Premium 3D-like radial gradient fill
      const grad = context.createRadialGradient(-3, -5, 2, 0, 0, 18);
      grad.addColorStop(0, '#ff99c8');
      grad.addColorStop(0.4, '#f43f5e');
      grad.addColorStop(0.85, '#e11d48');
      grad.addColorStop(1, '#9f1239');

      context.fillStyle = grad;
      context.fill();

      // Inner Highlight stroke for 3D rim effect
      context.lineWidth = 1.2;
      context.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      context.stroke();

      context.restore();
    };

    // Helper: Draw Golden Arrow
    const drawGoldenArrow = (context, x, y, angle, length) => {
      context.save();
      context.translate(x, y);
      context.rotate(angle);

      // Metallic Gold Gradient
      const goldGrad = context.createLinearGradient(0, -5, 0, 5);
      goldGrad.addColorStop(0, '#fef08a');
      goldGrad.addColorStop(0.3, '#d4af37');
      goldGrad.addColorStop(0.7, '#b45309');
      goldGrad.addColorStop(1, '#fef08a');

      // Arrow Shaft Glow
      context.shadowColor = '#fde047';
      context.shadowBlur = 15;

      // Shaft
      context.beginPath();
      context.rect(-length, -2.5, length, 5);
      context.fillStyle = goldGrad;
      context.fill();

      // Arrow Head (3D Diamond Tip)
      context.beginPath();
      context.moveTo(0, 0);
      context.lineTo(-24, -12);
      context.lineTo(-16, 0);
      context.lineTo(-24, 12);
      context.closePath();
      context.fillStyle = '#fef08a';
      context.fill();
      context.strokeStyle = '#d4af37';
      context.lineWidth = 1.5;
      context.stroke();

      // Golden Fletching (Feathers) at tail
      const tailX = -length;
      context.beginPath();
      context.moveTo(tailX, 0);
      context.lineTo(tailX - 20, -14);
      context.lineTo(tailX - 10, 0);
      context.lineTo(tailX - 20, 14);
      context.closePath();
      context.fillStyle = '#eab308';
      context.fill();

      context.restore();
    };

    // Create Burst Particles (Tiny Hearts + Sparkles)
    const triggerImpactBurst = () => {
      hitImpactOccurred = true;
      setAnimationPhase('impact');

      const count = width < 600 ? 500 : 900;
      const centerX = width / 2;
      const centerY = height / 2;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 3;
        const isHeart = Math.random() > 0.35;
        
        particles.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.5),
          vy: Math.sin(angle) * speed * (0.8 + Math.random() * 0.5) - Math.random() * 2,
          size: isHeart ? Math.random() * 0.8 + 0.3 : Math.random() * 3 + 1,
          color: isHeart 
            ? ['#ff758c', '#ff7eb3', '#f43f5e', '#ec4899', '#f472b6'][Math.floor(Math.random() * 5)]
            : ['#fef08a', '#ffffff', '#ffd166', '#f39c12'][Math.floor(Math.random() * 4)],
          alpha: 1,
          decay: Math.random() * 0.012 + 0.006,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.1,
          isHeart: isHeart
        });
      }

      // GSAP Timeline for Camera Zoom & Bloom & Screen Color Morphing
      const tl = gsap.timeline();

      tl.to({ zoom: 1, bloom: 0 }, {
        zoom: 1.35,
        bloom: 1,
        duration: 0.8,
        ease: 'power2.out',
        onUpdate: function () {
          cameraZoom = this.targets()[0].zoom;
          bloomOpacity = this.targets()[0].bloom;
        }
      })
      .to({ zoom: 1.35, bloom: 1 }, {
        zoom: 1.0,
        bloom: 0.2,
        duration: 1.4,
        ease: 'power3.inOut',
        onUpdate: function () {
          cameraZoom = this.targets()[0].zoom;
          bloomOpacity = this.targets()[0].bloom;
        }
      })
      .to({ progress: 0 }, {
        progress: 1,
        duration: 2.0,
        ease: 'power2.inOut',
        onUpdate: function () {
          bgTransitionProgress = this.targets()[0].progress;
        },
        onComplete: () => {
          setAnimationPhase('complete');
          if (onComplete) onComplete();
        }
      }, '-=1.2');
    };

    // Launch Arrow Timeline (After 2.2 seconds)
    const launchTimer = setTimeout(() => {
      setAnimationPhase('arrow_approaching');
      arrow.visible = true;

      gsap.to(arrow, {
        x: width / 2,
        duration: 2.2,
        ease: 'power2.in',
        onUpdate: () => {
          // Add sparkle tail behind golden arrow
          if (Math.random() > 0.2) {
            trailSparkles.push({
              x: arrow.x - arrow.length * 0.8 + (Math.random() - 0.5) * 10,
              y: arrow.y + (Math.random() - 0.5) * 12,
              size: Math.random() * 4 + 1.5,
              alpha: 1,
              decay: 0.04
            });
          }
        },
        onComplete: () => {
          triggerImpactBurst();
        }
      });
    }, 2200);

    // Main Render Loop
    const render = () => {
      const elapsedTime = (Date.now() - startTime) / 1000;

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      // Background Interpolation: Pure White to Soft Pink Gradient
      if (bgTransitionProgress === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      } else {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        // Interpolate colors dynamically
        const p = bgTransitionProgress;
        grad.addColorStop(0, `rgba(255, 255, 255, ${1 - p * 0.15})`);
        grad.addColorStop(0.5, `rgba(253, 232, 239, ${p})`);
        grad.addColorStop(1, `rgba(251, 207, 232, ${p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Camera Zoom & Center Pivot
      ctx.translate(width / 2, height / 2);
      ctx.scale(cameraZoom, cameraZoom);
      ctx.translate(-width / 2, -height / 2);

      // Heart Beating Dynamics
      const baseScale = width < 600 ? 5.5 : 8.5;
      const beatFrequency = hitImpactOccurred ? 8 : 3.5;
      const pulseAmount = Math.sin(elapsedTime * beatFrequency) * 0.35 + 1;
      heartScale = baseScale * pulseAmount;

      // Draw Glowing Center 3D Pink Heart (Before & during impact)
      if (bgTransitionProgress < 0.9) {
        const heartAlpha = Math.max(0, 1 - bgTransitionProgress * 1.1);
        ctx.globalAlpha = heartAlpha;

        const glowSize = 30 + Math.sin(elapsedTime * 4) * 15 + (hitImpactOccurred ? 50 : 0);
        drawHeartShape(
          ctx,
          width / 2,
          height / 2,
          heartScale,
          '#f43f5e',
          '#ec4899',
          glowSize
        );
        ctx.globalAlpha = 1.0;
      }

      // Draw Arrow Sparkle Trail
      for (let i = trailSparkles.length - 1; i >= 0; i--) {
        const sp = trailSparkles[i];
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0) {
          trailSparkles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#eab308';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Approaching Golden Arrow
      if (arrow.visible && !hitImpactOccurred) {
        drawGoldenArrow(ctx, arrow.x, arrow.y, 0, arrow.length);
      }

      // Render Impact Explosion Particles (Thousands of Hearts & Sparkles)
      if (hitImpactOccurred) {
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.08; // mild gravity
          p.vx *= 0.985; // friction drag
          p.vy *= 0.985;
          p.rotation += p.vRot;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          if (p.isHeart) {
            drawHeartShape(ctx, p.x, p.y, p.size * 1.5, p.color, p.color, 8);
          } else {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            // Draw 4-point star sparkle
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 2);
            ctx.lineTo(p.size * 0.5, -p.size * 0.5);
            ctx.lineTo(p.size * 2, 0);
            ctx.lineTo(p.size * 0.5, p.size * 0.5);
            ctx.lineTo(0, p.size * 2);
            ctx.lineTo(-p.size * 0.5, p.size * 0.5);
            ctx.lineTo(-p.size * 2, 0);
            ctx.lineTo(-p.size * 0.5, -p.size * 0.5);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // Screen Bloom Light Flash
      if (bloomOpacity > 0) {
        ctx.save();
        ctx.globalAlpha = bloomOpacity * 0.6;
        ctx.fillStyle = '#fff0f5';
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(launchTimer);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden bg-white touch-none select-none flex items-center justify-center"
      style={{ width: '100vw', height: '100vh' }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Elegant Subtitle / Guidance Overlay */}
      <div className="absolute bottom-10 left-0 right-0 text-center px-4 pointer-events-none transition-opacity duration-700">
        <p className="font-serif italic text-pink-700/70 text-sm tracking-widest uppercase">
          {animationPhase === 'beating' && 'A Special Moment Begins...'}
          {animationPhase === 'arrow_approaching' && 'Watch Closely... 💕'}
          {animationPhase === 'impact' && 'Happy Birthday Tamanna! ✨'}
        </p>
      </div>

      {/* Skip Button for quick testing or user convenience */}
      {showSkipBtn && (
        <button
          onClick={onComplete}
          className="absolute top-6 right-6 z-50 text-xs font-sans tracking-widest text-pink-700/80 bg-white/70 backdrop-blur-md border border-pink-200 px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all"
        >
          Skip Intro ✨
        </button>
      )}
    </div>
  );
}
