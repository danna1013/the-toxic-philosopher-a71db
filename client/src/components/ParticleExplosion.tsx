import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targetX: number;
  targetY: number;
}

interface ParticleExplosionProps {
  isActive: boolean;
  onComplete: () => void;
  clickX?: number;
  clickY?: number;
}

export default function ParticleExplosion({ isActive, onComplete, clickX = 0, clickY = 0 }: ParticleExplosionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置canvas尺寸
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // 生成粒子
    const particleCount = 300;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      // 随机角度和速度
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      
      // 目标位置(最终变成星星的位置)
      const targetX = Math.random() * canvas.width;
      const targetY = Math.random() * canvas.height;

      particles.push({
        x: clickX,
        y: clickY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3,
        alpha: 1,
        targetX,
        targetY
      });
    }

    let frame = 0;
    const totalFrames = 90; // 1.5秒 @ 60fps
    let animationId: number;

    const animate = () => {
      frame++;
      const progress = frame / totalFrames;

      // 清空画布
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 背景渐变(从白到黑)
      const bgColor = Math.floor(255 * (1 - progress));
      ctx.fillStyle = `rgb(${bgColor}, ${bgColor}, ${bgColor})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 绘制粒子
      particles.forEach(particle => {
        // 第一阶段(0-0.6):爆炸扩散
        if (progress < 0.6) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          
          // 减速
          particle.vx *= 0.97;
          particle.vy *= 0.97;
          
          // 添加重力
          particle.vy += 0.1;
        } 
        // 第二阶段(0.6-1.0):向目标位置移动
        else {
          const t = (progress - 0.6) / 0.4;
          particle.x += (particle.targetX - particle.x) * 0.1;
          particle.y += (particle.targetY - particle.y) * 0.1;
          particle.alpha = 1 - t * 0.3; // 逐渐变淡
        }

        // 绘制粒子
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
        ctx.fill();
      });

      if (frame < totalFrames) {
        animationId = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isActive, clickX, clickY, onComplete]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none"
      style={{ background: 'white' }}
    />
  );
}

