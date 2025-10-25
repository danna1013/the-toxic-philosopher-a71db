import { useState } from 'react';
import { useLocation } from 'wouter';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  warning: string;
  description: string;
  image: string;
  size: number;
  top: string;
}

const philosophers: Philosopher[] = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    warning: '⚠️ 你真的懂吗?',
    description: '古希腊"街头杠精",专治各种不懂装懂。',
    image: '/web-socrates.webp',
    size: 120,
    top: '15%',
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    warning: '⚠️ 别这么平庸',
    description: '宣布"上帝已死"的哲学摇滚巨星。',
    image: '/web-nietzsche.webp',
    size: 240,
    top: '30%',
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    warning: '⚠️ 你的逻辑有问题',
    description: '哲学界的"拆墙工",专拆语言骗局。',
    image: '/web-wittgenstein.webp',
    size: 300,
    top: '50%',
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    warning: '⚠️ 你配谈道德吗?',
    description: '准时散步的"哥尼斯堡时钟",为理性划界。',
    image: '/web-kant.webp',
    size: 200,
    top: '72%',
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    warning: '⚠️ 你在压抑什么?',
    description: '告诉你"你并不完全是自己的主人"的老爷爷。',
    image: '/web-freud.webp',
    size: 160,
    top: '88%',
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
        {[...Array(200)].map((_, i) => (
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

      {/* 导航栏 */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-wider">毒舌哲学家</h1>
          <p className="text-xs text-gray-400 tracking-widest">THE TOXIC PHILOSOPHER</p>
        </div>
        <div className="flex items-center gap-8 text-sm">
          <a href="/" className="hover:text-gray-300 transition-colors">首页</a>
          <a href="/about" className="hover:text-gray-300 transition-colors">设计理念</a>
          <a href="/select" className="hover:text-gray-300 transition-colors">查见反馈 ↗</a>
          <a href="/chat/socrates" className="hover:text-gray-300 transition-colors">求点赞评论 ↗</a>
        </div>
      </nav>

      {/* 标题 */}
      <div className="relative z-10 text-center pt-12 pb-8">
        <h1 className="text-5xl font-bold mb-4 tracking-wider">
          宇宙不在乎你的困惑
        </h1>
        <p className="text-gray-400 text-lg tracking-wider">选一个,或者滚</p>
      </div>

      {/* 竖直发光连接线 */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px transform -translate-x-1/2 z-0">
        <div
          className="w-full h-full"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.6) 20%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.6) 80%, transparent 100%)',
            boxShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,255,255,0.3)',
          }}
        />
      </div>

      {/* 星球容器 */}
      <div className="relative h-[1200px] w-full">
        {philosophers.map((phil) => (
          <div
            key={phil.id}
            className="absolute left-1/2 cursor-pointer transition-all duration-500 z-20"
            style={{
              top: phil.top,
              width: phil.size + 'px',
              height: phil.size + 'px',
              transform: `translate(calc(-50% + ${phil.id === 'wittgenstein' ? '45px' : '0px'}), -50%) scale(${hoveredId === phil.id ? 1.15 : hoveredId && hoveredId !== phil.id ? 0.85 : 1})`,
              opacity: hoveredId && hoveredId !== phil.id ? 0.3 : 1,
              filter: hoveredId && hoveredId !== phil.id ? 'blur(3px)' : 'none',
            }}
            onMouseEnter={() => setHoveredId(phil.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleSelect(phil.id)}
          >
            {/* 星球图片 */}
            <img
              src={`${phil.image}?t=${Date.now()}`}
              alt={phil.name}
              className="w-full h-full object-contain"
              style={{
                filter: hoveredId === phil.id ? 'brightness(1.2) drop-shadow(0 0 30px currentColor)' : 'brightness(1)',
                transition: 'filter 0.3s ease',
              }}
            />

            {/* 信息卡片 */}
            {hoveredId === phil.id && (
              <div className="absolute left-full ml-12 top-1/2 transform -translate-y-1/2 bg-black/80 backdrop-blur-sm border border-white/20 rounded-lg p-6 w-64 animate-fadeIn">
                <h3 className="text-2xl font-bold mb-1">{phil.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{phil.nameEn}</p>
                <p className="text-yellow-400 text-sm mb-2">{phil.warning}</p>
                <p className="text-gray-300 text-sm mb-4">{phil.description}</p>
                <p className="text-white/60 text-xs">点击进入对话 →</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 底部信息 */}
      <footer className="relative z-10 text-center pb-8 text-xs text-gray-500">
        <p>Made by CSTG 云产品一部 Eliseblai · Powered by GPT-4o</p>
      </footer>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-50%) translateX(20px); }
          to { opacity: 1; transform: translateY(-50%) translateX(0); }
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

