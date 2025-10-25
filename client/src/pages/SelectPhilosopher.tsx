import { useEffect, useState } from "react";
import { useLocation } from "wouter";

// 哲学家数据
const philosophers = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    toxic: '你真的懂吗?',
    intro: '用反问拆穿你的无知',
    position: { top: '8%' },
    size: 140,
    image: '/planet-1-socrates.png'
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    toxic: '别这么平庸',
    intro: '用直言击碎你的幻想',
    position: { top: '25%' },
    size: 180,
    image: '/planet-2-nietzsche.png'
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    toxic: '你的逻辑有问题',
    intro: '用逻辑揭露你的混乱',
    position: { top: '45%' },
    size: 200,
    image: '/planet-3-wittgenstein.png'
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    toxic: '你配谈道德吗?',
    intro: '用理性审判你的行为',
    position: { top: '65%' },
    size: 170,
    image: '/planet-4-kant.png'
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    toxic: '你在压抑什么?',
    intro: '用潜意识揭开你的伪装',
    position: { top: '83%' },
    size: 140,
    image: '/planet-5-freud.png'
  }
];

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [animationStage, setAnimationStage] = useState(0);
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [meteors, setMeteors] = useState<Array<{
    id: number;
    x: number;
    y: number;
    endX: number;
    endY: number;
    size: number;
    createdAt: number;
  }>>([]);

  useEffect(() => {
    setAnimationStage(1);
    
    const timer1 = setTimeout(() => {
      setAnimationStage(2);
    }, 100);

    const timer2 = setTimeout(() => {
      setAnimationStage(3);
    }, 1000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // 流星效果
  useEffect(() => {
    const interval = setInterval(() => {
      const startX = Math.random() * 100;
      const startY = -10;
      const endX = startX + (Math.random() * 40 - 20);
      const endY = 110;
      
      setMeteors((prev) => [
        ...prev.filter((m) => Date.now() - m.createdAt < 3500),
        {
          id: Date.now(),
          x: startX,
          y: startY,
          endX: endX,
          endY: endY,
          size: Math.random() * 1.5 + 3,
          createdAt: Date.now(),
        },
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getBackgroundColor = () => {
    if (animationStage === 1) return 'rgb(255, 255, 255)';
    if (animationStage === 2) return 'rgb(0, 0, 0)';
    return 'rgb(0, 0, 0)';
  };

  // 生成星星
  const stars = Array.from({ length: 200 }, (_, i) => {
    const rand = Math.random();
    let size;
    if (rand < 0.7) {
      size = Math.random() * 1 + 2;
    } else if (rand < 0.95) {
      size = Math.random() * 1 + 3;
    } else {
      size = Math.random() * 1 + 5;
    }
    
    const twinkleRand = Math.random();
    let twinkleType;
    if (twinkleRand < 0.6) {
      twinkleType = 'none';
    } else if (twinkleRand < 0.9) {
      twinkleType = 'slow';
    } else {
      twinkleType = 'fast';
    }
    
    return {
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size,
      opacity: Math.random() * 0.5 + 0.5,
      twinkleType,
      duration: twinkleType === 'slow' ? Math.random() * 3 + 5 : Math.random() * 1 + 2,
      delay: Math.random() * 10,
    };
  });

  // 渲染星球
  const renderPlanet = (philosopher: typeof philosophers[0]) => {
    const isHovered = hoveredPlanet === philosopher.id;
    const isOtherHovered = hoveredPlanet && hoveredPlanet !== philosopher.id;

    return (
      <div
        key={philosopher.id}
        className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer transition-all duration-500"
        style={{
          ...philosopher.position,
          opacity: isOtherHovered ? 0.3 : 1,
          filter: isOtherHovered ? 'blur(3px)' : 'none',
          zIndex: isHovered ? 20 : 10,
        }}
        onMouseEnter={() => setHoveredPlanet(philosopher.id)}
        onMouseLeave={() => setHoveredPlanet(null)}
        onClick={() => setLocation(`/chat/${philosopher.id}`)}
      >
        <div className="relative" style={{ width: `${philosopher.size}px`, height: `${philosopher.size}px` }}>
          {/* 星球图片 */}
          <img
            src={philosopher.image}
            alt={philosopher.name}
            className="w-full h-full object-contain transition-all duration-500"
            style={{
              transform: isHovered ? 'scale(1.2)' : 'scale(1)',
              filter: isHovered ? 'brightness(1.15) drop-shadow(0 0 30px rgba(255,255,255,0.4))' : 'brightness(1)',
            }}
          />

          {/* 悬停信息卡片 */}
          {isHovered && (
            <div
              className="absolute left-full ml-8 top-1/2 transform -translate-y-1/2 bg-black/90 backdrop-blur-sm border border-white/20 rounded-lg p-4 min-w-[220px] animate-fadeIn"
              style={{
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}
            >
              <div className="text-white font-bold text-lg mb-1">{philosopher.name}</div>
              <div className="text-gray-400 text-sm mb-2">{philosopher.nameEn}</div>
              <div className="text-red-400 text-sm font-medium mb-2">⚠️ {philosopher.toxic}</div>
              <div className="text-gray-300 text-xs">{philosopher.intro}</div>
              <div className="mt-3 text-center">
                <span className="text-white/80 text-xs">点击进入对话 →</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: getBackgroundColor() }}
    >
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
        <div className="px-8 py-5 flex items-center justify-between">
          <button
            onClick={() => setLocation("/")}
            className="flex flex-col gap-0.5 hover:opacity-70 transition-opacity"
          >
            <div className="text-lg font-bold tracking-wide text-white">毒舌哲学家</div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-gray-400">THE TOXIC PHILOSOPHER</div>
          </button>

          <div className="flex items-center gap-8">
            <button
              onClick={() => setLocation("/")}
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </button>
            <a
              href="#concept"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E2%80%9C%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E2%80%9D%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://km.woa.com/group/46663/articles/show/604677" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 星空背景 */}
      <div className="fixed inset-0 pointer-events-none">
        {/* 星星 */}
        {animationStage >= 2 && stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: 'white',
              boxShadow: star.size > 4 ? `0 0 ${star.size * 2}px rgba(255,255,255,0.8)` : 'none',
              opacity: star.opacity,
              animation: star.twinkleType !== 'none' ? `twinkle ${star.duration}s ease-in-out infinite` : 'none',
              animationDelay: `${star.delay}s`,
              willChange: star.twinkleType !== 'none' ? 'opacity' : 'auto',
            }}
          />
        ))}

        {/* 流星 */}
        {animationStage >= 3 && meteors.map((meteor) => {
          const angle = Math.atan2(meteor.endY - meteor.y, meteor.endX - meteor.x) * 180 / Math.PI;
          return (
            <div
              key={meteor.id}
              className="absolute"
              style={{
                left: `${meteor.x}%`,
                top: `${meteor.y}%`,
                animation: `meteorMove-${meteor.id} 3.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: `${meteor.size}px`,
                  height: `${meteor.size}px`,
                  background: 'white',
                  boxShadow: `0 0 ${meteor.size * 3}px ${meteor.size * 2}px rgba(255,255,255,0.8),
                             0 0 ${meteor.size * 5}px ${meteor.size * 3}px rgba(255,255,255,0.4)`,
                }}
              />
              <div
                className="absolute"
                style={{
                  width: '150px',
                  height: '2px',
                  background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%)',
                  transformOrigin: 'left center',
                  left: '0',
                  top: '50%',
                  filter: 'blur(1px)',
                  transform: `rotate(${angle}deg)`,
                }}
              />
              <style>{`
                @keyframes meteorMove-${meteor.id} {
                  0% {
                    left: ${meteor.x}%;
                    top: ${meteor.y}%;
                    opacity: 1;
                  }
                  100% {
                    left: ${meteor.endX}%;
                    top: ${meteor.endY}%;
                    opacity: 0;
                  }
                }
              `}</style>
            </div>
          );
        })}
      </div>

      {/* 主要内容 */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pt-24 pb-16 relative z-10">
        {/* 标题 */}
        <div 
          className="text-center mb-12 transition-opacity duration-1000"
          style={{ 
            opacity: animationStage >= 3 ? 1 : 0,
            transitionDelay: '0.3s'
          }}
        >
          <h1 className="text-6xl font-bold mb-4 text-white">
            宇宙不在乎你的困惑
          </h1>
          <p className="text-xl text-gray-400">
            选一个,或者滚
          </p>
        </div>

        {/* 星球项链区域 */}
        <div 
          className="flex-1 flex items-center justify-center py-12 transition-opacity duration-1000"
          style={{ 
            opacity: animationStage >= 3 ? 1 : 0,
            transitionDelay: '0.6s'
          }}
        >
          <div className="relative" style={{ width: '600px', height: '900px' }}>
            {/* 竖直发光连接线 */}
            <div 
              className="absolute left-1/2 top-0 bottom-0 transform -translate-x-1/2"
              style={{
                width: '2px',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 10%, rgba(255,255,255,0.6) 90%, rgba(255,255,255,0) 100%)',
                boxShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,255,255,0.3)',
                filter: 'blur(0.5px)',
              }}
            />

            {/* 渲染所有星球 */}
            {philosophers.map((philosopher) => renderPlanet(philosopher))}
          </div>
        </div>
      </main>

      {/* 底部信息 */}
      <footer 
        className="py-6 text-center text-sm text-gray-600 relative z-10 transition-opacity duration-1000"
        style={{ 
          opacity: animationStage >= 3 ? 1 : 0,
          transitionDelay: '0.9s'
        }}
      >
        Made by CSIG 云产品一部 Elisedai · Powered by GPT-4o
      </footer>

      {/* CSS动画 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-10px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(-50%);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

