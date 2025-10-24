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
    angle: 0,
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    portrait: '/portrait-nietzsche.png',
    intro: '用超人哲学碾压你的平庸,让你在痛苦中寻找力量。',
    quote: '"那些杀不死你的,会让你更强大"',
    symbol: '⚡',
    angle: 72,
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
    <div className="min-h-screen bg-white flex flex-col">
      {/* 导航栏 - 与首页一致 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="px-6 md:px-12 py-4 flex items-center justify-between">
          {/* 左侧品牌 */}
          <div className="flex items-center gap-3">
            <h1 className="text-base md:text-lg font-bold tracking-wide">
              毒舌哲学家
              <br />
              <span className="text-xs font-normal text-gray-500">THE TOXIC PHILOSOPHER</span>
            </h1>
          </div>

          {/* 右侧导航 */}
          <div className="flex items-center gap-6 md:gap-8">
            <a
              href="/"
              className="text-base text-black hover:text-black transition-colors relative group"
            >
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="#"
              className="text-base text-black hover:text-black transition-colors relative group"
            >
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E2%80%9C%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E2%80%9D%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-black hover:text-black transition-colors relative group"
            >
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="https://teko.woa.com/event/ai-agent/246"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-black hover:text-black transition-colors relative group"
            >
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <div className="flex-1 flex items-center justify-center p-4 pt-24 overflow-hidden relative">
        {/* 背景几何图案 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 animate-fade-in">
              选择你的哲学导师
            </h1>
            <p className="text-gray-600 text-base md:text-lg animate-fade-in" style={{animationDelay: '0.2s'}}>
              每位都有独特的毒舌方式
            </p>
          </div>

          {/* 圆形轮盘 */}
          <div className="relative w-full aspect-square max-w-2xl mx-auto">
            {/* 中心圆 */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 rounded-full border border-gray-300 flex items-center justify-center bg-white z-20">
              <div className="text-center">
                <p className="text-xs text-gray-400">悬停查看</p>
                <p className="text-xs text-gray-400">点击进入</p>
              </div>
            </div>

            {/* 轮盘容器 */}
            <div 
              className={`absolute inset-0 ${isPaused ? '' : 'animate-spin-slow'}`}
              style={{
                animationPlayState: isPaused ? 'paused' : 'running'
              }}
            >
              {philosophers.map((philosopher) => {
                const isHovered = hoveredId === philosopher.id;
                const radius = 42;
                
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
                    <div
                      className={`relative cursor-pointer transition-all duration-500 ${
                        isHovered ? 'scale-125' : 'scale-100'
                      }`}
                    >
                      {/* 肖像 - 统一黑白风格 */}
                      <div className={`w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 ${
                        isHovered ? 'border-black shadow-xl' : 'border-gray-400'
                      } bg-white transition-all duration-500`}>
                        <img
                          src={philosopher.portrait}
                          alt={philosopher.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* 名字 */}
                      <div className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <p className={`font-bold text-center transition-all duration-500 ${
                          isHovered ? 'text-base md:text-lg' : 'text-sm'
                        }`}>
                          {philosopher.name}
                        </p>
                      </div>

                      {/* 符号 */}
                      <div className={`absolute -top-1 -right-1 w-7 h-7 md:w-9 md:h-9 rounded-full bg-black text-white flex items-center justify-center text-sm md:text-base font-bold transition-all duration-500 ${
                        isHovered ? 'scale-110' : 'scale-100'
                      }`}>
                        {philosopher.symbol}
                      </div>
                    </div>

                    {/* 悬停信息卡片 */}
                    {isHovered && (
                      <div className="absolute top-full mt-10 left-1/2 transform -translate-x-1/2 w-56 md:w-72 bg-white border border-black p-5 shadow-xl animate-fade-in z-40">
                        <h3 className="text-lg md:text-xl font-bold mb-1">{philosopher.name}</h3>
                        <p className="text-xs text-gray-500 mb-3">{philosopher.nameEn}</p>
                        <p className="text-sm mb-3 leading-relaxed">{philosopher.intro}</p>
                        <p className="text-xs italic text-gray-500 border-l-2 border-black pl-2">
                          {philosopher.quote}
                        </p>
                        <div className="mt-3 text-center">
                          <button className="px-5 py-1.5 bg-black text-white text-xs hover:bg-gray-800 transition-colors">
                            开始对话
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 连接线 */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 5}}>
              {philosophers.map((philosopher) => {
                const radius = 42;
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
                    strokeWidth={hoveredId === philosopher.id ? '1.5' : '0.5'}
                    className="transition-all duration-500"
                  />
                );
              })}
            </svg>
          </div>

          {/* 底部提示 */}
          <div className="text-center mt-12 md:mt-16">
            <p className="text-gray-400 text-xs md:text-sm">
              轮盘会自动旋转,悬停可暂停并查看详情
            </p>
          </div>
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

