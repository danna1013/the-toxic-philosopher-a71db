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
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          {/* 左侧品牌名 */}
          <div className="text-sm font-medium tracking-wider">THE TOXIC PHILOSOPHER</div>
          
          {/* 右侧导航 */}
          <div className="flex items-center gap-8">
            <a href="#home" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#concept" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E2%80%9C%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E2%80%9D%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-gray-600 hover:text-black transition-colors group"
            >
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://teko.woa.com/event/ai-agent/246" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-gray-600 hover:text-black transition-colors group"
            >
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 背景纹理和几何图案组合 */}
      <div className="absolute inset-0 pointer-events-none">
        {/* 网格纹理背景 */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* 几何图案层 */}
        <div className="absolute inset-0 opacity-[0.06]">
        {/* 随机散落的圆形 */}
        <div className="absolute top-[8%] left-[12%] w-24 h-24 border border-black rounded-full"></div>
        <div className="absolute top-[15%] right-[18%] w-16 h-16 border-2 border-black rounded-full"></div>
        <div className="absolute bottom-[25%] left-[8%] w-32 h-32 border border-black rounded-full"></div>
        <div className="absolute bottom-[12%] right-[15%] w-20 h-20 border border-black rounded-full"></div>
        <div className="absolute top-[45%] left-[25%] w-12 h-12 border border-black rounded-full"></div>
        <div className="absolute top-[60%] right-[30%] w-28 h-28 border border-black rounded-full"></div>
        
        {/* 随机散落的方形 */}
        <div className="absolute top-[22%] left-[35%] w-20 h-20 border border-black rotate-12"></div>
        <div className="absolute top-[38%] right-[12%] w-24 h-24 border-2 border-black rotate-[-15deg]"></div>
        <div className="absolute bottom-[35%] left-[45%] w-16 h-16 border border-black rotate-45"></div>
        <div className="absolute bottom-[18%] right-[40%] w-18 h-18 border border-black rotate-[25deg]"></div>
        <div className="absolute top-[70%] left-[15%] w-14 h-14 border border-black rotate-[-8deg]"></div>
        
        {/* 随机散落的三角形 */}
        <div className="absolute top-[28%] right-[25%] w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[24px] border-b-black rotate-[35deg]"></div>
        <div className="absolute bottom-[40%] right-[8%] w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[31px] border-b-black rotate-[-20deg]"></div>
        <div className="absolute top-[52%] left-[38%] w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[21px] border-b-black rotate-[15deg]"></div>
        
        {/* 随机散落的小点 */}
        <div className="absolute top-[18%] left-[28%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute top-[42%] right-[22%] w-3 h-3 bg-black rounded-full"></div>
        <div className="absolute bottom-[28%] left-[32%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute bottom-[45%] right-[35%] w-3 h-3 bg-black rounded-full"></div>
        <div className="absolute top-[65%] left-[48%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute top-[35%] left-[18%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute bottom-[55%] right-[12%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute top-[48%] left-[52%] w-2 h-2 bg-black rounded-full"></div>
        <div className="absolute bottom-[38%] left-[22%] w-2 h-2 bg-black rounded-full"></div>
        
        {/* 随机散落的线条 */}
        <div className="absolute top-[25%] left-[42%] w-16 h-px bg-black rotate-[25deg]"></div>
        <div className="absolute bottom-[32%] right-[28%] w-20 h-px bg-black rotate-[-35deg]"></div>
        <div className="absolute top-[55%] right-[45%] w-12 h-px bg-black rotate-[15deg]"></div>
        <div className="absolute top-[32%] right-[18%] w-14 h-px bg-black rotate-[45deg]"></div>
        <div className="absolute bottom-[48%] left-[28%] w-18 h-px bg-black rotate-[-25deg]"></div>
        <div className="absolute top-[62%] left-[38%] w-16 h-px bg-black rotate-[35deg]"></div>
        
        {/* 更多圆形 */}
        <div className="absolute top-[35%] right-[38%] w-20 h-20 border border-black rounded-full"></div>
        <div className="absolute bottom-[52%] left-[18%] w-18 h-18 border border-black rounded-full"></div>
        <div className="absolute top-[58%] right-[22%] w-22 h-22 border border-black rounded-full"></div>
        
        {/* 更多方形 */}
        <div className="absolute top-[48%] left-[12%] w-16 h-16 border border-black rotate-[18deg]"></div>
        <div className="absolute bottom-[42%] right-[32%] w-20 h-20 border border-black rotate-[-22deg]"></div>
        <div className="absolute top-[25%] left-[48%] w-14 h-14 border border-black rotate-[32deg]"></div>
        
        {/* 更多三角形 */}
        <div className="absolute bottom-[58%] left-[42%] w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[28px] border-b-black rotate-[42deg]"></div>
        <div className="absolute top-[38%] right-[48%] w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[24px] border-b-black rotate-[-28deg]"></div>
        </div>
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
        id="home"
        className={`flex-1 flex flex-col items-center justify-center px-6 md:px-8 py-12 pt-24 md:pt-32 transition-opacity duration-500 relative z-10 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 主标题区域 */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20 max-w-6xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black tracking-tight leading-[1.1] mb-4 md:mb-6">
            真相往往不太礼貌
          </h1>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-gray-600 tracking-tight leading-[1.2]">
            但总比谎言有用
          </h2>
        </div>

        {/* 副标题 - 哲学家名字 */}
        <p className="text-base md:text-lg lg:text-xl text-gray-500 mb-12 md:mb-16 lg:mb-20 text-center leading-relaxed tracking-wide">
          苏格拉底、尼采、维特根斯坦、康德、弗洛伊德
          <br className="hidden md:block" />
          <span className="md:inline-block md:ml-2">在此等你</span>
        </p>

        {/* Logo区域 - 可点击 */}
        <div className="flex flex-col items-center mb-12 md:mb-16 lg:mb-20">
          <div
            className="cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group mb-6"
            onClick={handleLogoClick}
          >
            <img
              src="/logo.png"
              alt="The Toxic Philosopher"
              className="w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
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
        <div className="text-center space-y-5 md:space-y-6 max-w-2xl mb-12 md:mb-0">
          {/* 装饰性分割 */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* 品牌名称 */}
          <h3 className="text-base md:text-lg lg:text-xl font-light tracking-[0.35em] text-black uppercase">
            The Toxic Philosopher
          </h3>
          
          {/* 引言和说明 */}
          <div className="space-y-2 md:space-y-3">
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
      <div className="py-6 text-center relative z-10 bg-white">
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

