import { useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [isExploding, setIsExploding] = useState(false);
  const [, setLocation] = useLocation();

  const handleLogoClick = () => {
    setIsExploding(true);
    setTimeout(() => {
      setLocation("/select");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative overflow-hidden">
      {/* 粒子爆炸效果容器 */}
      {isExploding && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="particle absolute"
              style={{
                left: "50%",
                top: "50%",
                width: `${Math.random() * 30 + 10}px`,
                height: `${Math.random() * 30 + 10}px`,
                animation: `explode ${Math.random() * 0.8 + 1.2}s cubic-bezier(0.4, 0, 0.2, 1) forwards`,
                animationDelay: `${Math.random() * 0.2}s`,
                transform: `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`,
                "--tx": `${(Math.random() - 0.5) * 2000}px`,
                "--ty": `${(Math.random() - 0.5) * 2000}px`,
                "--rotation": `${Math.random() * 720 - 360}deg`,
              } as React.CSSProperties}
            >
              <svg viewBox="0 0 20 20" className="w-full h-full">
                <polygon
                  points={
                    Math.random() > 0.5
                      ? "10,0 20,20 0,20"
                      : "0,0 20,0 20,20 0,20"
                  }
                  fill="none"
                  stroke="black"
                  strokeWidth="1"
                />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* 主要内容 */}
      <div
        className={`flex-1 flex flex-col items-center justify-center px-6 md:px-8 lg:px-12 py-12 md:py-16 transition-opacity duration-500 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 顶部装饰线 */}
        <div className="w-20 h-px bg-black mb-10 md:mb-12"></div>

        {/* 主标题区域 - 视觉中心 */}
        <div className="text-center mb-8 md:mb-10 max-w-6xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-black tracking-tight leading-[1.1] mb-4">
            真相往往不太礼貌
          </h1>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-gray-700 tracking-tight leading-[1.15]">
            但总比谎言有用
          </h2>
        </div>

        {/* 核心说明文字 */}
        <div className="text-center mb-10 md:mb-12 max-w-3xl">
          <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed mb-6">
            五位哲学大师,用最毒的舌,说最真的话
          </p>
          
          {/* 分割线装饰 */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gray-300"></div>
            <div className="w-2 h-2 border border-gray-300 rotate-45"></div>
            <div className="w-12 h-px bg-gray-300"></div>
          </div>

          {/* 哲学家列表 */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 text-sm md:text-base text-gray-500 mb-8">
            <div className="space-y-1">
              <div className="font-medium text-black">苏格拉底</div>
              <div className="text-xs text-gray-400">反问大师</div>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-black">尼采</div>
              <div className="text-xs text-gray-400">直言不讳</div>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-black">维特根斯坦</div>
              <div className="text-xs text-gray-400">逻辑解构</div>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-black">康德</div>
              <div className="text-xs text-gray-400">理性批判</div>
            </div>
            <div className="space-y-1 col-span-2 md:col-span-1">
              <div className="font-medium text-black">弗洛伊德</div>
              <div className="text-xs text-gray-400">潜意识分析</div>
            </div>
          </div>
        </div>

        {/* Logo区域 */}
        <div className="flex flex-col items-center mb-10 md:mb-12">
          <div
            className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group mb-5"
            onClick={handleLogoClick}
          >
            <img
              src="/logo.png"
              alt="The Toxic Philosopher"
              className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </div>

          {/* 点击提示 */}
          <div 
            className="flex flex-col items-center cursor-pointer group"
            onClick={handleLogoClick}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-px bg-gray-400 group-hover:bg-black transition-colors"></div>
              <p className="text-sm md:text-base text-gray-500 group-hover:text-black transition-colors tracking-wider font-medium">
                点击进入
              </p>
              <div className="w-8 h-px bg-gray-400 group-hover:bg-black transition-colors"></div>
            </div>
            
            {/* 向下箭头动画 */}
            <svg 
              className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors animate-bounce" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>

        {/* 底部区域 */}
        <div className="text-center space-y-5 md:space-y-6 max-w-2xl">
          {/* 装饰性分割 */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* 品牌名称 */}
          <h3 className="text-xl md:text-2xl font-light tracking-[0.35em] text-black uppercase">
            The Toxic Philosopher
          </h3>
          
          {/* 引言和说明 */}
          <div className="space-y-3">
            <p className="text-sm md:text-base text-gray-500 italic tracking-wide">
              "语言是世界的边界"
            </p>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-xl mx-auto">
              让哲学的思考与毒舌的态度陪伴前行中的你
            </p>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className="py-6 text-center">
        <p className="text-xs text-gray-400 tracking-wide">
          Made by elisedai · Powered by GPT-4o
        </p>
      </div>

      <style>{`
        @keyframes explode {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) rotate(var(--rotation)) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

