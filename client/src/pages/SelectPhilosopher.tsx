import { useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [animationStage, setAnimationStage] = useState(0);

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

  // 根据动画阶段计算背景色
  const getBackgroundColor = () => {
    if (animationStage === 1) return 'rgb(255, 255, 255)'; // 白色
    if (animationStage === 2) return 'rgb(0, 0, 0)'; // 开始渐变到黑色
    return 'rgb(0, 0, 0)'; // 纯黑
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: getBackgroundColor() }}
    >
      {/* 导航栏 */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-all duration-500 ${
        animationStage >= 2 ? 'bg-black/90 opacity-100' : 'bg-white/90 opacity-0'
      }`}>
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
        {/* 星星 */}
        {Array.from({ length: 200 }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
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
      <div className={`py-6 text-center relative z-10 transition-all duration-500 ${
        animationStage >= 3 ? 'opacity-100' : 'opacity-0'
      }`}>
        <p className="text-xs text-gray-600 tracking-wide">
          点击首页按钮返回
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
      `}</style>
    </div>
  );
}
