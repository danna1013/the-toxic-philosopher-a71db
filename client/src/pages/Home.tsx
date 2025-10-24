import { useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [isExploding, setIsExploding] = useState(false);
  const [, setLocation] = useLocation();

  const handleLogoClick = () => {
    setIsExploding(true);
    // 等待动画完成后跳转
    setTimeout(() => {
      setLocation("/select");
    }, 1500);
  };

  // 哲学家金句预览
  const quotes = [
    { philosopher: "苏格拉底", quote: "你确定你真的理解自己在说什么吗?" },
    { philosopher: "尼采", quote: "这就是你的全部追求?多么平庸。" },
    { philosopher: "维特根斯坦", quote: "你的表述毫无逻辑可言。" },
    { philosopher: "康德", quote: "你的行为违背了道德律令。" },
    { philosopher: "弗洛伊德", quote: "你的潜意识在说谎。" },
  ];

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
        className={`flex-1 flex flex-col items-center justify-center p-4 md:p-8 transition-opacity duration-500 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 顶部标语区 */}
        <div className="text-center mb-12 max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-black tracking-tight leading-tight">
            停止自我安慰
            <br />
            接受思想暴击
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-4">
            五位哲学大师,用最毒舌的方式,给你最深刻的智慧
          </p>

          <p className="text-sm md:text-base text-gray-500 italic">
            "语言是世界的边界" — 维特根斯坦
          </p>
        </div>

        {/* Logo - 可点击 */}
        <div className="mb-12">
          <div
            className="cursor-pointer transition-transform hover:scale-105 active:scale-95 group"
            onClick={handleLogoClick}
          >
            <img
              src="/logo.png"
              alt="The Toxic Philosopher"
              className="w-48 h-48 md:w-64 md:h-64 object-contain"
            />
            <p className="text-center mt-4 text-sm font-medium opacity-60 group-hover:opacity-100 transition-opacity">
              点击开始被"怼"
            </p>
          </div>
        </div>

        {/* 金句预览区 */}
        <div className="w-full max-w-4xl mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-6">
            他们会对你说什么?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quotes.map((item, index) => (
              <div
                key={index}
                className="border-2 border-black p-4 hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <p className="text-xs font-medium mb-2 opacity-60 group-hover:opacity-80">
                  {item.philosopher}
                </p>
                <p className="text-sm leading-relaxed">"{item.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* 特色说明 */}
        <div className="max-w-2xl text-center space-y-4 mb-8">
          <div className="flex items-center justify-center gap-8 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-black"></div>
              <span>毒舌但智慧</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-black"></div>
              <span>短小而精悍</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-black"></div>
              <span>AI驱动</span>
            </div>
          </div>
        </div>

        {/* 底部标题 */}
        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-light tracking-[0.3em] text-black">
            THE TOXIC PHILOSOPHER
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-2">
            让哲学家用真话戳穿你的幻想
          </p>
        </div>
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

