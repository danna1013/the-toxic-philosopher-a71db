import { useState } from 'react';
import { useLocation } from 'wouter';

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);

  // 页面加载动画
  useState(() => {
    setTimeout(() => setIsLoaded(true), 100);
  });

  return (
    <div 
      className="min-h-screen text-white relative overflow-hidden transition-all duration-1000 ease-out"
      style={{
        background: isLoaded 
          ? 'linear-gradient(to bottom, #000000 0%, #000000 100%)' 
          : 'linear-gradient(to bottom, #ffffff 0%, #f0f0f0 100%)'
      }}
    >
      {/* 导航栏 */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b transition-all duration-1000 ease-out"
        style={{
          backgroundColor: isLoaded ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)',
          borderColor: isLoaded ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          color: isLoaded ? '#ffffff' : '#000000',
          opacity: isLoaded ? 1 : 0
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => setLocation('/')}
            className="text-xl font-bold hover:text-gray-300 transition-colors"
          >
            毒舌哲学家
            <div className="text-xs font-normal tracking-wider text-gray-400">THE TOXIC PHILOSOPHER</div>
          </button>
          <div className="flex gap-8">
            <button 
              onClick={() => setLocation('/')}
              className="text-sm hover:text-gray-300 transition-colors"
            >
              首页
            </button>
            <button className="text-sm hover:text-gray-300 transition-colors">
              设计理念
            </button>
          </div>
        </div>
      </nav>

      {/* 背景装饰 */}
      <div 
        className="fixed inset-0 pointer-events-none transition-opacity duration-1000 ease-out"
        style={{ opacity: isLoaded ? 1 : 0 }}
      >
        {/* 星星 */}
        {Array.from({ length: 200 }, (_, i) => {
          const size = Math.random() * 2 + 1;
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const delay = Math.random() * 3;
          const duration = 2 + Math.random() * 2;
          
          return (
            <div
              key={`star-${i}`}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            />
          );
        })}

        {/* 流动曲线 */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          {Array.from({ length: 30 }, (_, i) => {
            const y = (i / 30) * 1000;
            const amplitude = 50 + Math.sin(i * 0.2) * 30;
            const frequency = 0.01 + (i % 3) * 0.005;
            
            let path = `M 0 ${y}`;
            for (let x = 0; x <= 1000; x += 20) {
              const wave = Math.sin(x * frequency + i * 0.3) * amplitude;
              path += ` L ${x} ${y + wave}`;
            }
            
            return (
              <path
                key={`curve-${i}`}
                d={path}
                fill="none"
                stroke="white"
                strokeWidth="0.5"
                opacity={0.3}
              />
            );
          })}
        </svg>
      </div>

      {/* 主内容 */}
      <div 
        className="relative z-10 pt-32 pb-20 px-6 transition-all duration-1000 ease-out"
        style={{ 
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)'
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">选择你的哲学导师</h1>
          <p className="text-xl text-gray-400 mb-16">五位思想之光,在宇宙中等待</p>

          {/* 星球容器 - 已清空 */}
          <div className="min-h-[600px] flex items-center justify-center">
            <p className="text-gray-500 text-lg">星球已清空,等待新的设计...</p>
          </div>

          <p className="text-sm text-gray-500 mt-12">
            悬停星球查看详情 · 点击开始对话
          </p>
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

