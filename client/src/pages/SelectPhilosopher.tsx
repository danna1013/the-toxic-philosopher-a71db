import { useLocation } from "wouter";
import { useState } from 'react';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  years: string;
  photo: string;
  toxicPreview: string;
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
    photo: '/photo-socrates.jpg',
    toxicPreview: '你真的懂吗?',
    intro: '**你以为你很聪明?** 我会用问题拆穿你的自以为是,让你在反问中认清自己的无知。准备好被质疑了吗?',
    quote: '"未经审视的人生不值得过"',
    symbol: '?',
    angle: -90,
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    years: '1844-1900',
    photo: '/photo-nietzsche.jpg',
    toxicPreview: '别这么平庸',
    intro: '**你的平庸让我窒息。** 我会用超人哲学碾压你的舒适区,让你在痛苦中寻找真正的力量。敢面对吗?',
    quote: '"那些杀不死你的,会让你更强大"',
    symbol: '⚡',
    angle: -18,
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    years: '1889-1951',
    photo: '/photo-wittgenstein.jpg',
    toxicPreview: '你在说废话',
    intro: '**你的语言一片混乱。** 我会用逻辑解构你的每一句话,让你明白什么是真正的思考。准备好被纠正吗?',
    quote: '"凡是可以说的,都可以说清楚"',
    symbol: '∴',
    angle: 54,
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    years: '1724-1804',
    photo: '/photo-kant.jpg',
    toxicPreview: '你的理由呢?',
    intro: '**你的行为经得起推敲吗?** 我会用绝对命令审判你的每一个选择,让你在理性中找到真正的自律。',
    quote: '"头顶的星空,心中的道德律"',
    symbol: '★',
    angle: 126,
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    years: '1856-1939',
    photo: '/photo-freud.jpg',
    toxicPreview: '你在逃避什么',
    intro: '**你的潜意识出卖了你。** 我会揭露你不愿承认的真实欲望,让你直面内心最深的黑暗。怕了吗?',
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
    <div className="min-h-screen bg-[#f5f1e8] flex flex-col relative overflow-hidden">
      {/* 复古纸张纹理背景 */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
        {/* 泛黄渐变 */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#e8dcc4] opacity-20" />
      </div>

      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f1e8]/95 backdrop-blur-sm border-b border-[#d4c5a9]">
        <div className="px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-base md:text-lg font-bold tracking-wide text-[#3a2f1f]">
              毒舌哲学家
              <br />
              <span className="text-xs font-normal text-[#6b5d4a]">THE TOXIC PHILOSOPHER</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 md:gap-8">
            <a href="/" className="text-base text-[#3a2f1f] hover:text-black transition-colors relative group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#3a2f1f] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#" className="text-base text-[#3a2f1f] hover:text-black transition-colors relative group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#3a2f1f] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E2%80%9C%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E2%80%9D%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-[#3a2f1f] hover:text-black transition-colors relative group"
            >
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#3a2f1f] group-hover:w-full transition-all duration-300"></span>
            </a>
            <a
              href="https://teko.woa.com/event/ai-agent/246"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-[#3a2f1f] hover:text-black transition-colors relative group"
            >
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#3a2f1f] group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <div className="flex-1 flex items-center justify-center p-4 pt-24 overflow-hidden relative">
        {/* 主容器 */}
        <div className="relative z-10 w-full max-w-7xl">
          {/* 标题区域 */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 animate-fade-in text-[#2a1f0f]">
              选择你的哲学导师
            </h1>
            <p className="text-[#6b5d4a] text-sm md:text-base animate-fade-in font-serif italic" style={{animationDelay: '0.2s'}}>
              五位思想家,五种毒舌方式 · 准备好被怼了吗?
            </p>
          </div>

          {/* 天文仪轮盘 */}
          <div className="relative w-full aspect-square max-w-4xl mx-auto">
            {/* 轮盘容器 - 自动旋转 */}
            <div 
              className={`absolute inset-0 ${isPaused ? '' : 'animate-spin-slow'}`}
              style={{
                animationPlayState: isPaused ? 'paused' : 'running'
              }}
            >
              {/* SVG轨道和装饰 */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                {/* 外圈轨道 - 粗实线,复古色 */}
                <circle
                  cx="200"
                  cy="200"
                  r="165"
                  fill="none"
                  stroke="#8b7355"
                  strokeWidth="3"
                  opacity="0.6"
                />
                
                {/* 中圈装饰 - 虚线 */}
                <circle
                  cx="200"
                  cy="200"
                  r="125"
                  fill="none"
                  stroke="#a89078"
                  strokeWidth="1.5"
                  strokeDasharray="8,6"
                  opacity="0.4"
                />
                
                {/* 内圈装饰 - 细实线 */}
                <circle
                  cx="200"
                  cy="200"
                  r="85"
                  fill="none"
                  stroke="#c4b5a0"
                  strokeWidth="1"
                  opacity="0.3"
                />

                {/* 刻度线 - 每30度,复古风格 */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180);
                  const x1 = 200 + 160 * Math.cos(angle);
                  const y1 = 200 + 160 * Math.sin(angle);
                  const x2 = 200 + 170 * Math.cos(angle);
                  const y2 = 200 + 170 * Math.sin(angle);
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#8b7355"
                      strokeWidth="2"
                      opacity="0.5"
                    />
                  );
                })}

                {/* 罗盘指针 - 指向各哲学家 */}
                {philosophers.map((philosopher) => {
                  const angle = philosopher.angle * (Math.PI / 180);
                  const x = 200 + 165 * Math.cos(angle);
                  const y = 200 + 165 * Math.sin(angle);
                  const isHovered = hoveredId === philosopher.id;
                  
                  return (
                    <line
                      key={philosopher.id}
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke={isHovered ? '#5a4a3a' : '#c4b5a0'}
                      strokeWidth={isHovered ? '2' : '0.8'}
                      opacity={isHovered ? '0.7' : '0.25'}
                      className="transition-all duration-500"
                      strokeDasharray={isHovered ? '0' : '4,4'}
                    />
                  );
                })}

                {/* 中心罗盘装饰 - 复古风格 */}
                <g>
                  {/* 中心圆 - 泛黄纸张色 */}
                  <circle cx="200" cy="200" r="40" fill="#f5f1e8" stroke="#8b7355" strokeWidth="2.5" opacity="0.9" />
                  
                  {/* 八方位标记 - 衬线字体 */}
                  {['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'].map((dir, i) => {
                    const angle = (i * 45 - 90) * (Math.PI / 180);
                    const x = 200 + 28 * Math.cos(angle);
                    const y = 200 + 28 * Math.sin(angle);
                    return (
                      <text
                        key={dir}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="9"
                        fontFamily="Georgia, serif"
                        fill="#5a4a3a"
                        opacity="0.6"
                        fontWeight="bold"
                      >
                        {i % 2 === 0 ? dir[0] : '·'}
                      </text>
                    );
                  })}
                  
                  {/* 中心文字 - 复古衬线体 */}
                  <text
                    x="200"
                    y="200"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="11"
                    fontFamily="Georgia, serif"
                    fill="#3a2f1f"
                    opacity="0.7"
                    fontStyle="italic"
                  >
                    选择
                  </text>
                </g>
              </svg>

              {/* 哲学家照片 */}
              {philosophers.map((philosopher) => {
                const isHovered = hoveredId === philosopher.id;
                const angle = philosopher.angle * (Math.PI / 180);
                const radius = 41.25; // 百分比
                
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);

                return (
                  <div
                    key={philosopher.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      zIndex: isHovered ? 40 : 10,
                      filter: hoveredId && !isHovered ? 'opacity(0.3) blur(2px)' : 'none',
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
                    {!isHovered ? (
                      /* 照片状态 */
                      <div className="relative cursor-pointer animate-float" style={{animationDelay: `${philosopher.angle * 0.01}s`}}>
                        {/* 照片容器 - 撕裂边缘效果 */}
                        <div 
                          className="relative w-32 h-40 md:w-40 md:h-48 bg-white shadow-2xl transition-all duration-500 hover:scale-105"
                          style={{
                            clipPath: 'polygon(2% 0%, 98% 1%, 99% 3%, 100% 98%, 97% 100%, 3% 99%, 0% 97%, 1% 2%)',
                            filter: 'sepia(0.15) contrast(1.1)',
                          }}
                        >
                          <img
                            src={philosopher.photo}
                            alt={philosopher.name}
                            className="w-full h-full object-cover"
                            style={{
                              filter: 'grayscale(0.3) sepia(0.2)',
                            }}
                          />
                          {/* 照片边框 - 复古相框效果 */}
                          <div className="absolute inset-0 border-4 border-[#e8dcc4] pointer-events-none" />
                        </div>

                        {/* 名字和年代 - 手写体风格 */}
                        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-center">
                          <p className="font-bold text-base md:text-lg text-[#2a1f0f] mb-0.5">
                            {philosopher.name}
                          </p>
                          <p className="text-xs text-[#6b5d4a] font-serif italic mb-1">
                            {philosopher.years}
                          </p>
                          <p className="text-xs text-[#8b4513] font-medium bg-[#fff8dc] px-2 py-0.5 rounded border border-[#d4a574]">
                            {philosopher.toxicPreview}
                          </p>
                        </div>

                        {/* 符号徽章 - 复古印章风格 */}
                        <div className="absolute -top-3 -right-3 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#8b4513] text-[#fff8dc] flex items-center justify-center text-xl md:text-2xl font-bold shadow-lg border-2 border-[#5a2f0f]">
                          {philosopher.symbol}
                        </div>
                      </div>
                    ) : (
                      /* 简介卡片状态 - 故障艺术切换 */
                      <div className="relative cursor-pointer animate-glitch-in">
                        {/* 简介卡片 - 同样的撕裂边缘 */}
                        <div 
                          className="relative w-64 md:w-80 bg-[#fff8dc] shadow-2xl p-6 md:p-8"
                          style={{
                            clipPath: 'polygon(2% 0%, 98% 1%, 99% 3%, 100% 98%, 97% 100%, 3% 99%, 0% 97%, 1% 2%)',
                            filter: 'sepia(0.1)',
                          }}
                        >
                          {/* 卡片边框 */}
                          <div className="absolute inset-0 border-4 border-[#d4a574] pointer-events-none" />
                          
                          {/* 内容 */}
                          <div className="relative z-10">
                            <h3 className="text-2xl md:text-3xl font-bold mb-1 text-[#2a1f0f]">{philosopher.name}</h3>
                            <p className="text-xs text-[#6b5d4a] mb-4 font-serif italic">
                              {philosopher.nameEn} · {philosopher.years}
                            </p>
                            <p className="text-sm md:text-base mb-4 leading-relaxed text-[#3a2f1f]" dangerouslySetInnerHTML={{ __html: philosopher.intro }} />
                            <p className="text-xs md:text-sm italic text-[#6b5d4a] border-l-3 border-[#8b4513] pl-3 mb-5 font-serif">
                              {philosopher.quote}
                            </p>
                            <div className="text-center">
                              <button className="px-8 py-3 bg-[#8b4513] text-[#fff8dc] text-sm md:text-base font-bold hover:bg-[#5a2f0f] transition-colors shadow-lg border-2 border-[#5a2f0f]">
                                准备被怼
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 背景巨大符号 */}
                        <div 
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[20rem] opacity-[0.03] pointer-events-none z-0 text-[#8b4513]"
                          style={{ fontFamily: 'Georgia, serif' }}
                        >
                          {philosopher.symbol}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 底部提示 - 复古风格 */}
          <div className="text-center mt-12 md:mt-16">
            <p className="text-[#6b5d4a] text-xs md:text-sm font-serif italic">
              轮盘缓慢旋转,悬停可暂停并查看详情 · 点击进入对话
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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes glitch-in {
          0% {
            opacity: 0;
            transform: translateX(-3px);
          }
          20% {
            opacity: 0.5;
            transform: translateX(3px);
          }
          40% {
            opacity: 0.8;
            transform: translateX(-2px);
          }
          60% {
            opacity: 0.9;
            transform: translateX(2px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-spin-slow {
          animation: spin-slow 100s linear infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-glitch-in {
          animation: glitch-in 0.4s ease-out forwards;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}

