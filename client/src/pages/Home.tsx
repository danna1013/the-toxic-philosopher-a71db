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
      {/* 背景装饰图案 */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        {/* 左上角几何图案 */}
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-black rotate-45"></div>
        <div className="absolute top-40 left-32 w-16 h-16 border border-black"></div>
        
        {/* 右上角图案 */}
        <div className="absolute top-32 right-16 w-24 h-24">
          <div className="w-full h-full border-2 border-black rounded-full"></div>
        </div>
        <div className="absolute top-16 right-40 w-12 h-12 border border-black rotate-45"></div>
        
        {/* 左下角图案 */}
        <div className="absolute bottom-32 left-20 w-28 h-28">
          <div className="absolute inset-0 border-2 border-black"></div>
          <div className="absolute inset-4 border border-black rotate-45"></div>
        </div>
        
        {/* 右下角图案 */}
        <div className="absolute bottom-40 right-24 w-20 h-20 border-2 border-black rounded-full"></div>
        <div className="absolute bottom-20 right-48 w-16 h-16 border border-black"></div>
        
        {/* 中间区域的细微装饰 */}
        <div className="absolute top-1/3 left-1/4 w-8 h-8 border border-black rotate-12"></div>
        <div className="absolute top-2/3 right-1/3 w-6 h-6 bg-black rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-10 h-10 border border-black rotate-45"></div>
      </div>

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
        className={`flex-1 flex flex-col items-center justify-center md:justify-start px-6 md:px-8 py-12 md:pt-24 lg:pt-32 transition-opacity duration-500 relative z-10 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 顶部装饰线 */}
        <div className="w-16 h-px bg-black mb-12 md:mb-16"></div>

        {/* 主标题区域 */}
        <div className="text-center mb-16 md:mb-20 lg:mb-24 max-w-5xl relative">
          {/* 标题周围的装饰图案 */}
          <div className="absolute -left-20 top-10 w-12 h-12 border border-gray-200 rotate-45 hidden lg:block"></div>
          <div className="absolute -right-16 top-20 w-8 h-8 border border-gray-200 hidden lg:block"></div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black tracking-tight leading-[1.15] mb-2">
            真相往往不太礼貌
          </h1>
          
          <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-gray-700 tracking-tight leading-[1.2]">
            但总比谎言有用
          </h2>
        </div>

        {/* 分割线装饰 */}
        <div className="flex items-center gap-3 mb-14 md:mb-16 lg:mb-20">
          <div className="w-8 h-px bg-gray-300"></div>
          <div className="w-2 h-2 border border-gray-300 rotate-45"></div>
          <div className="w-8 h-px bg-gray-300"></div>
        </div>

        {/* 副标题 */}
        <p className="text-sm md:text-base lg:text-lg text-gray-500 mb-14 md:mb-16 lg:mb-20 text-center leading-relaxed tracking-wide">
          苏格拉底、尼采、维特根斯坦、康德、弗洛伊德
          <br className="hidden md:block" />
          <span className="md:inline-block md:ml-2">在此等你</span>
        </p>

        {/* Logo区域 - 可点击 */}
        <div className="flex flex-col items-center mb-14 md:mb-16 lg:mb-20 relative">
          {/* Logo周围的装饰图案 */}
          <div className="absolute -left-24 top-1/3 w-16 h-16 border border-gray-200 rotate-12 hidden lg:block"></div>
          <div className="absolute -right-20 top-1/2 w-10 h-10 border border-gray-200 rounded-full hidden lg:block"></div>
          
          <div
            className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group mb-6"
            onClick={handleLogoClick}
          >
            <img
              src="/logo.png"
              alt="The Toxic Philosopher"
              className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </div>

          {/* 点击提示 */}
          <div 
            className="flex flex-col items-center cursor-pointer group"
            onClick={handleLogoClick}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-px bg-gray-400 group-hover:bg-black transition-colors"></div>
              <p className="text-sm text-gray-500 group-hover:text-black transition-colors tracking-wider">
                点击进入
              </p>
              <div className="w-6 h-px bg-gray-400 group-hover:bg-black transition-colors"></div>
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
        <div className="text-center space-y-6 md:space-y-8 max-w-2xl mb-12 md:mb-0">
          {/* 装饰性分割 */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* 品牌名称 */}
          <h3 className="text-lg md:text-xl lg:text-2xl font-light tracking-[0.35em] text-black uppercase">
            The Toxic Philosopher
          </h3>
          
          {/* 引言和说明 */}
          <div className="space-y-3 md:space-y-4">
            <p className="text-xs md:text-sm text-gray-500 italic tracking-wide">
              "语言是世界的边界"
            </p>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
              让哲学的思考与毒舌的态度陪伴前行中的你
            </p>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className="py-6 text-center mt-auto relative z-10">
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

