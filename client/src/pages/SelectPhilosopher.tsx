import { useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [animationStage, setAnimationStage] = useState(0);
  const [meteors, setMeteors] = useState<Array<{
    id: number;
    x: number;
    y: number;
    angle: number;
    size: number;
    createdAt: number;
  }>>([]);

  useEffect(() => {
    // 阶段1: 初始状态(白色背景)
    setAnimationStage(1);
    
    // 阶段2: 开始渐变(0.1秒后)
    const timer1 = setTimeout(() => {
      setAnimationStage(2);
    }, 100);

    // 阶段3: 完全显现(1秒后)
    const timer2 = setTimeout(() => {
      setAnimationStage(3);
    }, 1000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // 流星效果 - 增强版
  useEffect(() => {
    const interval = setInterval(() => {
      setMeteors((prev) => [
        ...prev.filter((m) => Date.now() - m.createdAt < 2500),
        {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 50,
          angle: Math.random() * 60 - 30,
          size: Math.random() * 0.5 + 1,
          createdAt: Date.now(),
        },
      ]);
    }, 2000); // 每2秒一颗

    return () => clearInterval(interval);
  }, []);

  // 根据动画阶段计算背景色
  const getBackgroundColor = () => {
    if (animationStage === 1) return 'rgb(255, 255, 255)'; // 白色
    if (animationStage === 2) return 'rgb(0, 0, 0)'; // 开始渐变到黑色
    return 'rgb(0, 0, 0)'; // 纯黑
  };

  // 生成星星 - 三层大小
  const stars = Array.from({ length: 200 }, (_, i) => {
    const rand = Math.random();
    let size;
    if (rand < 0.7) {
      // 70% 小星星 (2-3px)
      size = Math.random() * 1 + 2;
    } else if (rand < 0.95) {
      // 25% 中星星 (3-4px)
      size = Math.random() * 1 + 3;
    } else {
      // 5% 大星星 (5-6px)
      size = Math.random() * 1 + 5;
    }
    return {
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size,
      opacity: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 3 + 2,
    };
  });

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: getBackgroundColor() }}
    >
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
        <div className="px-8 py-5 flex items-center justify-between">
          {/* 左侧品牌名 */}
          <button
            onClick={() => setLocation("/")}
            className="flex flex-col gap-0.5 hover:opacity-70 transition-opacity"
          >
            <div className="text-lg font-bold tracking-wide text-white">毒舌哲学家</div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-gray-400">THE TOXIC PHILOSOPHER</div>
          </button>
          
          {/* 右侧导航 */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setLocation("/")}
              className="relative text-base text-gray-400 hover:text-white transition-colors group"
            >
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </button>
            <a href="#concept" className="relative text-base text-gray-400 hover:text-white transition-colors group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 星空背景 */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${
        animationStage >= 2 ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* 星星 - 三层大小 */}
        {stars.map((star) => (
          <div
            key={`star-${star.id}`}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${star.duration}s`,
              boxShadow: star.size >= 5 
                ? '0 0 10px 2px rgba(255, 255, 255, 0.8)' 
                : star.size >= 3 
                ? '0 0 6px 1px rgba(255, 255, 255, 0.6)' 
                : 'none',
            }}
          />
        ))}

        {/* 流星 */}
        {meteors.map((meteor) => (
          <div
            key={meteor.id}
            className="absolute bg-white rounded-full animate-meteor"
            style={{
              left: `${meteor.x}%`,
              top: `${meteor.y}%`,
              width: `${meteor.size * 3}px`,
              height: `${meteor.size * 3}px`,
              transform: `rotate(${meteor.angle}deg)`,
              boxShadow: `0 0 20px 4px rgba(255, 255, 255, 0.9), 0 0 40px 8px rgba(255, 255, 255, 0.5)`,
            }}
          />
        ))}

        {/* 流动的白色曲线装饰 */}
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={`curve-${i}`}
            className="absolute opacity-10"
            style={{
              left: `${Math.random() * 80}%`,
              top: `${Math.random() * 80}%`,
              width: '400px',
              height: '400px',
            }}
          >
            <path
              d={`M 0,200 Q ${100 + Math.random() * 100},${100 + Math.random() * 100} 200,200 T 400,200`}
              fill="none"
              stroke="white"
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>

      {/* 主要内容 */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 pt-32 relative z-10">
        {/* 标题 */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          animationStage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
            选择你的哲学导师
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 tracking-wide">
            五位思想之光,在宇宙中等待
          </p>
        </div>

        {/* 星球区域(已清空) */}
        <div className={`text-center text-gray-500 text-lg transition-all duration-1000 ${
          animationStage >= 3 ? 'opacity-100' : 'opacity-0'
        }`}>
          星球已清空,等待新的设计...
        </div>
      </div>

      {/* 页脚 */}
      <div className="py-6 text-center relative z-10 bg-black">
        <p className="text-xs text-gray-400 tracking-wide">
          Made by CSIG 云产品一部 Elisedai · Powered by GPT-4o
        </p>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        @keyframes meteor {
          0% {
            transform: translateX(0) translateY(0) rotate(var(--angle));
            opacity: 1;
          }
          100% {
            transform: translateX(400px) translateY(400px) rotate(var(--angle));
            opacity: 0;
          }
        }
        
        .animate-meteor {
          animation: meteor 2.5s linear forwards;
        }
        
        /* 流星尾迹 */
        .animate-meteor::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 150px;
          height: 2px;
          background: linear-gradient(to right, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.5), transparent);
          transform: translate(-100%, -50%);
          filter: blur(1px);
        }
      `}</style>
    </div>
  );
}

