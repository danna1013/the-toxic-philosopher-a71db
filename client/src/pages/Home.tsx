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
        {/* 主标题 */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black tracking-tight text-center px-4">
          停止自我安慰
        </h1>

        {/* 副标题 */}
        <p className="text-xl md:text-2xl text-gray-600 mb-16 text-center">
          让哲学家用毒舌给你智慧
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
        <div className="flex flex-col items-center animate-bounce mb-8">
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
        <h2 className="text-2xl md:text-3xl font-light tracking-[0.3em] text-black">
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

