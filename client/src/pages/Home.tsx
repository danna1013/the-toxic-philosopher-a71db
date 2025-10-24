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
        className={`flex-1 flex flex-col items-center justify-center p-6 md:p-8 transition-opacity duration-500 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 顶部小字 */}
        <div className="text-center mb-8">
          <p className="text-xs md:text-sm text-gray-400 tracking-wider">
            哲学家也会说人话，只是比较毒
          </p>
        </div>

        {/* 主标题 */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-black tracking-tight text-center px-4 leading-tight">
          被怼一下
          <br />
          清醒一点
        </h1>

        {/* 副标题 */}
        <p className="text-base md:text-lg text-gray-600 mb-12 text-center max-w-lg">
          苏格拉底、尼采、维特根斯坦、康德、弗洛伊德<br />
          等你来被怒
        </p>

        {/* Logo - 可点击 */}
        <div
          className="cursor-pointer transition-transform hover:scale-105 active:scale-95 mb-6 group"
          onClick={handleLogoClick}
        >
          <img
            src="/logo.png"
            alt="The Toxic Philosopher"
            className="w-56 h-56 md:w-72 md:h-72 object-contain"
          />
        </div>

        {/* 点击提示 */}
        <p className="text-sm text-gray-500 mb-12 animate-pulse">
          点击开始
        </p>

        {/* 特性标签 */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-12 text-xs text-gray-600">
          <span className="px-3 py-1.5 border border-gray-300 hover:bg-black hover:text-white transition-colors cursor-default">
            AI 驱动
          </span>
          <span className="px-3 py-1.5 border border-gray-300 hover:bg-black hover:text-white transition-colors cursor-default">
            实时对话
          </span>
          <span className="px-3 py-1.5 border border-gray-300 hover:bg-black hover:text-white transition-colors cursor-default">
            句句见血
          </span>
          <span className="px-3 py-1.5 border border-gray-300 hover:bg-black hover:text-white transition-colors cursor-default">
            不超 30 字
          </span>
        </div>

        {/* 底部标题和说明 */}
        <div className="text-center space-y-3">
          <h2 className="text-xl md:text-2xl font-light tracking-[0.3em] text-black">
            THE TOXIC PHILOSOPHER
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            苏格拉底 · 尼采 · 维特根斯坦 · 康德 · 弗洛伊德
          </p>
        </div>
      </div>

      {/* 页脚 */}
      <div className="py-4 text-center">
        <p className="text-xs text-gray-400">
          Powered by GPT-4o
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

