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

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* 粒子爆炸效果容器 */}
      {isExploding && (
        <div className="absolute inset-0 pointer-events-none">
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
        className={`flex flex-col items-center transition-opacity duration-500 ${
          isExploding ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 标语 */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-black tracking-tight">
          语言是世界的边界
        </h1>

        {/* 副标题 */}
        <p className="text-lg md:text-xl text-gray-600 mb-16 text-center max-w-2xl px-4">
          让柏拉图的奥义与笛卡尔的边界杜标同许...
        </p>

        {/* Logo - 可点击 */}
        <div
          className="cursor-pointer transition-transform hover:scale-105 active:scale-95 mb-8"
          onClick={handleLogoClick}
        >
          <img
            src="/logo.png"
            alt="The Toxic Philosopher"
            className="w-64 h-64 md:w-80 md:h-80 object-contain"
          />
        </div>

        {/* 交互提示 */}
        <div className="flex flex-col items-center animate-bounce">
          <svg
            className="w-8 h-8 text-black"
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

        {/* 底部标题 */}
        <h2 className="text-2xl md:text-3xl font-light mt-8 tracking-[0.3em] text-black">
          THE TOXIC PHILOSOPHER
        </h2>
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

