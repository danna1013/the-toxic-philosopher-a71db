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
        {/* 主标题 */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 text-black tracking-tight text-center px-4 leading-tight">
          真相往往不太礼貌
        </h1>
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-12 text-black tracking-tight text-center px-4 leading-tight">
          但总比谎言有用
        </h2>

        {/* 副标题 */}
        <p className="text-base md:text-lg text-gray-600 mb-12 text-center leading-relaxed">
          苏格拉底、尼采、维特根斯坦、康德、弗洛伊德
          <br />
          在此等你
        </p>

        {/* Logo - 可点击 */}
        <div
          className="cursor-pointer transition-transform hover:scale-105 active:scale-95 mb-16 group"
          onClick={handleLogoClick}
        >
          <img
            src="/logo.png"
            alt="The Toxic Philosopher"
            className="w-56 h-56 md:w-72 md:h-72 object-contain"
          />
        </div>

        {/* 底部标题和说明 */}
        <div className="text-center space-y-4 max-w-2xl">
          <h3 className="text-xl md:text-2xl font-light tracking-[0.3em] text-black">
            THE TOXIC PHILOSOPHER
          </h3>
          
          <div className="text-sm md:text-base text-gray-600 leading-relaxed space-y-2">
            <p className="italic">"语言是世界的边界"</p>
            <p>让哲学的思考与毒舌的态度陪伴前行中的你</p>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className="py-4 text-center">
        <p className="text-xs text-gray-400">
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

