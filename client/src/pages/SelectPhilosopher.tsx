import { useLocation } from "wouter";
import { useState } from 'react';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  portrait: string;
  intro: string;
  quote: string;
  symbol: string;
  angle: number;
}

const philosophers: Philosopher[] = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    portrait: '/portrait-socrates.png',
    intro: '用问题拆穿你的自以为是,让你在反问中认清自己的无知。',
    quote: '"未经审视的人生不值得过"',
    symbol: '?',
    angle: 0, // 正上方
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    portrait: '/portrait-nietzsche.png',
    intro: '用超人哲学碾压你的平庸,让你在痛苦中寻找力量。',
    quote: '"那些杀不死你的,会让你更强大"',
    symbol: '⚡',
    angle: 72, // 顺时针72度
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    portrait: '/portrait-wittgenstein.png',
    intro: '用逻辑解构你的语言混乱,让你明白什么是真正的思考。',
    quote: '"凡是可以说的,都可以说清楚"',
    symbol: '∴',
    angle: 144,
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    portrait: '/portrait-kant.png',
    intro: '用绝对命令审判你的道德,让你在理性中找到自律。',
    quote: '"头顶的星空,心中的道德律"',
    symbol: '★',
    angle: 216,
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    portrait: '/portrait-freud.png',
    intro: '用潜意识揭露你的真实欲望,让你直面内心的黑暗。',
    quote: '"梦是通往潜意识的捷径"',
    symbol: '◐',
    angle: 288,
  },
];

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const handleSelect = (id: string) => {
    setLocation(`/chat/${id}`);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 overflow-hidden relative">
      {/* 背景几何图案 - 延续首页风格 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 网格纹理 */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* 主容器 */}
      <div className="relative z-10 w-full max-w-6xl">
        {/* 标题区域 */}
        <div className="text-center mb-16 md:mb-24">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            选择你的哲学导师
          </h1>
          <p className="text-gray-600 text-lg md:text-xl animate-fade-in" style={{animationDelay: '0.2s'}}>
            每位都有独特的毒舌方式
          </p>
        </div>

        {/* 圆形轮盘 */}
        <div className="relative w-full aspect-square max-w-3xl mx-auto">
          {/* 中心圆 */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-black flex items-center justify-center bg-white z-20">
            <div className="text-center">
              <p className="text-xs md:text-sm text-gray-500">悬停查看</p>
              <p className="text-xs md:text-sm text-gray-500">点击进入</p>
            </div>
          </div>

          {/* 轮盘容器 - 自动旋转 */}
          <div 
            className={`absolute inset-0 ${isPaused ? '' : 'animate-spin-slow'}`}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running'
            }}
          >
            {philosophers.map((philosopher) => {
              const isHovered = hoveredId === philosopher.id;
              const radius = 45; // 半径百分比
              
              // 计算位置
              const x = 50 + radius * Math.sin((philosopher.angle * Math.PI) / 180);
              const y = 50 - radius * Math.cos((philosopher.angle * Math.PI) / 180);

              return (
                <div
                  key={philosopher.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    zIndex: isHovered ? 30 : 10,
                  }}
                  onMouseEnter={() => {
                    setHoveredId(philosopher.id);
                    setIsPaused(true);
                  }}
                  onMouseLeave={() => {
                    setHoveredId(null);
                    setIsPaused(false);
                  }}
                  onClick={() => handleSelect(philosopher.id)}
                >
                  {/* 哲学家肖像 */}
                  <div
                    className={`relative cursor-pointer transition-all duration-500 ${
                      isHovered ? 'scale-150' : 'scale-100'
                    }`}
                  >
                    {/* 肖像图片 */}
                    <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 ${
                      isHovered ? 'border-black shadow-2xl' : 'border-gray-300'
                    } bg-white transition-all duration-500`}>
                      <img
                        src={philosopher.portrait}
                        alt={philosopher.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* 名字 */}
                    <div className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap transition-all duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-70'
                    }`}>
                      <p className={`font-bold text-center ${isHovered ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>
                        {philosopher.name}
                      </p>
                    </div>

                    {/* 符号装饰 */}
                    <div className={`absolute -top-2 -right-2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black text-white flex items-center justify-center text-lg md:text-xl font-bold transition-all duration-500 ${
                      isHovered ? 'scale-125' : 'scale-100'
                    }`}>
                      {philosopher.symbol}
                    </div>
                  </div>

                  {/* 悬停时显示的详细信息卡片 */}
                  {isHovered && (
                    <div className="absolute top-full mt-12 left-1/2 transform -translate-x-1/2 w-64 md:w-80 bg-white border-2 border-black p-6 shadow-2xl animate-fade-in z-40">
                      <h3 className="text-xl md:text-2xl font-bold mb-2">{philosopher.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{philosopher.nameEn}</p>
                      <p className="text-sm md:text-base mb-4 leading-relaxed">{philosopher.intro}</p>
                      <p className="text-xs md:text-sm italic text-gray-500 border-l-2 border-black pl-3">
                        {philosopher.quote}
                      </p>
                      <div className="mt-4 text-center">
                        <button className="px-6 py-2 bg-black text-white text-sm hover:bg-gray-800 transition-colors">
                          开始对话
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 连接线 - 从中心到各个哲学家 */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 5}}>
            {philosophers.map((philosopher) => {
              const radius = 45;
              const x = 50 + radius * Math.sin((philosopher.angle * Math.PI) / 180);
              const y = 50 - radius * Math.cos((philosopher.angle * Math.PI) / 180);
              
              return (
                <line
                  key={philosopher.id}
                  x1="50%"
                  y1="50%"
                  x2={`${x}%`}
                  y2={`${y}%`}
                  stroke={hoveredId === philosopher.id ? '#000' : '#e5e7eb'}
                  strokeWidth={hoveredId === philosopher.id ? '2' : '1'}
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-16 md:mt-24">
          <p className="text-gray-400 text-sm">
            轮盘会自动旋转,悬停可暂停并查看详情
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
      `}</style>
    </div>
  );
}

