import { useLocation } from "wouter";
import { useState } from 'react';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  years: string;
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
    years: '470-399 BC',
    portrait: '/portrait-socrates.png',
    intro: '用问题拆穿你的自以为是,让你在反问中认清自己的无知。',
    quote: '"未经审视的人生不值得过"',
    symbol: '?',
    angle: -90, // 正右方
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    years: '1844-1900',
    portrait: '/portrait-nietzsche.png',
    intro: '用超人哲学碾压你的平庸,让你在痛苦中寻找力量。',
    quote: '"那些杀不死你的,会让你更强大"',
    symbol: '⚡',
    angle: -18, // 顺时针72度
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    years: '1889-1951',
    portrait: '/portrait-wittgenstein.png',
    intro: '用逻辑解构你的语言混乱,让你明白什么是真正的思考。',
    quote: '"凡是可以说的,都可以说清楚"',
    symbol: '∴',
    angle: 54,
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    years: '1724-1804',
    portrait: '/portrait-kant.png',
    intro: '用绝对命令审判你的道德,让你在理性中找到自律。',
    quote: '"头顶的星空,心中的道德律"',
    symbol: '★',
    angle: 126,
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    years: '1856-1939',
    portrait: '/portrait-freud.png',
    intro: '用潜意识揭露你的真实欲望,让你直面内心的黑暗。',
    quote: '"梦是通往潜意识的捷径"',
    symbol: '◐',
    angle: 198,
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
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-base md:text-lg font-bold tracking-wide">
              毒舌哲学家
              <br />
              <span className="text-xs font-normal text-gray-500">THE TOXIC PHILOSOPHER</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 md:gap-8">
            <a href="/" className="text-base text-black hover:text-black transition-colors relative group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-base text-black hover:text-black transition-colors relative group">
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
        {/* 纸张纹理背景 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* 主容器 */}
        <div className="relative z-10 w-full max-w-7xl">
          {/* 标题区域 */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 animate-fade-in">
              选择你的哲学导师
            </h1>
            <p className="text-gray-500 text-sm md:text-base animate-fade-in" style={{animationDelay: '0.2s'}}>
              五位思想家,五种毒舌方式
            </p>
          </div>

          {/* 天文仪轮盘 */}
          <div className="relative w-full aspect-square max-w-3xl mx-auto">
            {/* 轮盘容器 - 自动旋转 */}
            <div 
              className={`absolute inset-0 ${isPaused ? '' : 'animate-spin-slow'}`}
              style={{
                animationPlayState: isPaused ? 'paused' : 'running'
              }}
            >
              {/* SVG轨道和装饰 */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                {/* 外圈轨道 - 粗实线 */}
                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="black"
                  strokeWidth="2"
                  opacity="0.8"
                />
                
                {/* 中圈装饰 - 虚线 */}
                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  fill="none"
                  stroke="black"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                
                {/* 内圈装饰 - 细实线 */}
                <circle
                  cx="200"
                  cy="200"
                  r="80"
                  fill="none"
                  stroke="black"
                  strokeWidth="0.5"
                  opacity="0.2"
                />

                {/* 刻度线 - 每30度一个 */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180);
                  const x1 = 200 + 155 * Math.cos(angle);
                  const y1 = 200 + 155 * Math.sin(angle);
                  const x2 = 200 + 165 * Math.cos(angle);
                  const y2 = 200 + 165 * Math.sin(angle);
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="black"
                      strokeWidth="1"
                      opacity="0.4"
                    />
                  );
                })}

                {/* 罗盘指针 - 指向各哲学家 */}
                {philosophers.map((philosopher) => {
                  const angle = philosopher.angle * (Math.PI / 180);
                  const x = 200 + 160 * Math.cos(angle);
                  const y = 200 + 160 * Math.sin(angle);
                  const isHovered = hoveredId === philosopher.id;
                  
                  return (
                    <line
                      key={philosopher.id}
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke={isHovered ? 'black' : '#d1d5db'}
                      strokeWidth={isHovered ? '1.5' : '0.5'}
                      opacity={isHovered ? '0.6' : '0.2'}
                      className="transition-all duration-500"
                    />
                  );
                })}

                {/* 中心罗盘装饰 */}
                <g>
                  {/* 中心圆 */}
                  <circle cx="200" cy="200" r="35" fill="white" stroke="black" strokeWidth="2" />
                  
                  {/* 八方位标记 */}
                  {['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'].map((dir, i) => {
                    const angle = (i * 45 - 90) * (Math.PI / 180);
                    const x = 200 + 25 * Math.cos(angle);
                    const y = 200 + 25 * Math.sin(angle);
                    return (
                      <text
                        key={dir}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="8"
                        fontFamily="serif"
                        opacity="0.5"
                      >
                        {i % 2 === 0 ? dir[0] : '·'}
                      </text>
                    );
                  })}
                  
                  {/* 中心文字 */}
                  <text
                    x="200"
                    y="200"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="10"
                    fontFamily="serif"
                    opacity="0.6"
                  >
                    选择
                  </text>
                </g>
              </svg>

              {/* 哲学家肖像 */}
              {philosophers.map((philosopher) => {
                const isHovered = hoveredId === philosopher.id;
                const angle = philosopher.angle * (Math.PI / 180);
                const radius = 40; // 百分比
                
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);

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
                        isHovered ? 'scale-110' : 'scale-100'
                      }`}
                    >
                      {/* 肖像 */}
                      <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 ${
                        isHovered ? 'border-black shadow-2xl' : 'border-gray-400'
                      } bg-white transition-all duration-500`}>
                        <img
                          src={philosopher.portrait}
                          alt={philosopher.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* 名字和年代 */}
                      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-center">
                        <p className={`font-bold transition-all duration-500 ${
                          isHovered ? 'text-base md:text-lg' : 'text-sm'
                        }`}>
                          {philosopher.name}
                        </p>
                        <p className="text-xs text-gray-500 font-serif italic mt-0.5">
                          {philosopher.years}
                        </p>
                      </div>

                      {/* 符号 */}
                      <div className={`absolute -top-2 -right-2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black text-white flex items-center justify-center text-base md:text-lg font-bold transition-all duration-500 ${
                        isHovered ? 'scale-110' : 'scale-100'
                      }`}>
                        {philosopher.symbol}
                      </div>
                    </div>

                    {/* 悬停信息卡片 */}
                    {isHovered && (
                      <div className="absolute top-full mt-16 left-1/2 transform -translate-x-1/2 w-64 md:w-80 bg-white border-2 border-black p-6 shadow-2xl animate-fade-in z-40">
                        <h3 className="text-xl md:text-2xl font-bold mb-1">{philosopher.name}</h3>
                        <p className="text-xs text-gray-500 mb-4 font-serif italic">{philosopher.nameEn} · {philosopher.years}</p>
                        <p className="text-sm md:text-base mb-4 leading-relaxed">{philosopher.intro}</p>
                        <p className="text-xs md:text-sm italic text-gray-600 border-l-2 border-black pl-3 mb-4">
                          {philosopher.quote}
                        </p>
                        <div className="text-center">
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
          </div>

          {/* 底部提示 */}
          <div className="text-center mt-12 md:mt-16">
            <p className="text-gray-400 text-xs md:text-sm font-serif italic">
              轮盘缓慢旋转,悬停可暂停并查看详情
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
          animation: spin-slow 80s linear infinite;
        }
      `}</style>
    </div>
  );
}

