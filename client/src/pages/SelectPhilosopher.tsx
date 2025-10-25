import { useState } from 'react';
import { useLocation } from 'wouter';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  warning: string;
  description: string;
  image: string;
  size: number; // 星球大小(px)
  top: number; // 距离容器顶部的距离(%)
  offsetX: number; // 水平偏移量(px),用于对齐视觉中心
}

const philosophers: Philosopher[] = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    warning: '你真的懂吗?',
    description: '用提问拆穿你的无知',
    image: '/web-socrates.png?v=2',
    size: 120,
    top: 8,
    offsetX: 0,
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    warning: '别这么平庸',
    description: '用直言击碎你的幻想',
    image: '/web-nietzsche.png?v=2',
    size: 240,
    top: 22,
    offsetX: 0,
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    warning: '你的逻辑有问题',
    description: '用语言解构你的困惑',
    image: '/web-wittgenstein.png?v=4',
    size: 300,
    top: 42,
    offsetX: 30,
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    warning: '你配谈道德吗?',
    description: '用理性审判你的行为',
    image: '/web-kant.png?v=4',
    size: 200,
    top: 68,
    offsetX: 0,
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    warning: '你在压抑什么?',
    description: '用潜意识揭露你的欲望',
    image: '/web-freud.png?v=2',
    size: 160,
    top: 85,
    offsetX: 0,
  },
];

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setLocation(`/chat/${id}`);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* 星空背景 */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's',
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* 标题 */}
      <div className="relative z-10 pt-20 pb-12 text-center">
        <h1 className="text-5xl font-bold mb-4">宇宙不在乎你的困惑</h1>
        <p className="text-xl text-gray-400">选一个,或者滚</p>
      </div>

      {/* 星球项链容器 */}
      <div className="relative z-10 w-full" style={{ height: '1200px' }}>
        {/* 竖直发光连接线 */}
        <div
          className="absolute left-1/2 transform -translate-x-1/2"
          style={{
            width: '2px',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.8) 10%, rgba(255,255,255,0.8) 90%, transparent 100%)',
            boxShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,255,255,0.3)',
          }}
        />

        {/* 五个星球 */}
        {philosophers.map((phil) => (
          <div
            key={phil.id}
            className="absolute left-1/2 transform -translate-x-1/2 transition-all duration-500 ease-out cursor-pointer"
            style={{
              top: `${phil.top}%`,
              left: `calc(50% + ${phil.offsetX}px)`,
              width: `${phil.size}px`,
              height: `${phil.size}px`,
              opacity: hoveredId && hoveredId !== phil.id ? 0.3 : 1,
              filter: hoveredId && hoveredId !== phil.id ? 'blur(3px)' : 'none',
              transform: hoveredId === phil.id 
                ? `translateX(calc(-50% - ${phil.offsetX}px)) scale(1.15)` 
                : `translateX(calc(-50% - ${phil.offsetX}px)) scale(1)`,
              zIndex: hoveredId === phil.id ? 20 : 10,
            }}
            onMouseEnter={() => setHoveredId(phil.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleSelect(phil.id)}
          >
            {/* 星球图片 */}
            <img
              src={phil.image}
              alt={phil.name}
              className="w-full h-full object-contain transition-all duration-500"
              style={{
                filter: hoveredId === phil.id 
                  ? 'brightness(1.2) drop-shadow(0 0 30px currentColor)' 
                  : 'brightness(1)',
              }}
            />

            {/* 悬停信息卡片 */}
            {hoveredId === phil.id && (
              <div
                className="absolute left-full ml-8 top-1/2 transform -translate-y-1/2 
                           bg-black/90 backdrop-blur-sm border border-white/20 rounded-lg 
                           p-6 min-w-[280px] animate-fade-in"
                style={{
                  boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
                }}
              >
                <h3 className="text-2xl font-bold mb-1">{phil.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{phil.nameEn}</p>
                <div className="flex items-center gap-2 mb-3 text-yellow-400">
                  <span>⚠️</span>
                  <span className="font-medium">{phil.warning}</span>
                </div>
                <p className="text-gray-300 text-sm mb-4">{phil.description}</p>
                <div className="text-right text-sm text-gray-400">
                  点击进入对话 →
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-50%) translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
          }
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

