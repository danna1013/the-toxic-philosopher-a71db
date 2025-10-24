import { useState, useEffect } from 'react';

// 哲学家数据
const philosophers = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    years: '前470-前399',
    warning: '你真的懂吗?',
    intro: '用反问法拆穿你的自以为是',
    quote: '"未经审视的人生不值得过"',
    portrait: '/portrait-minimal-socrates.png',
    color: '#4A90E2',
    position: { top: '20%', left: '15%' }
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Friedrich Nietzsche',
    years: '1844-1900',
    warning: '别这么平庸',
    intro: '用超人哲学碾压你的平庸',
    quote: '"上帝已死"',
    portrait: '/portrait-minimal-nietzsche.png',
    color: '#E74C3C',
    position: { top: '15%', right: '18%' }
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Ludwig Wittgenstein',
    years: '1889-1951',
    warning: '你在说废话',
    intro: '用逻辑分析揭露你的语言混乱',
    quote: '"凡可言说的,都能说清楚"',
    portrait: '/portrait-minimal-wittgenstein.png',
    color: '#9B59B6',
    position: { bottom: '20%', left: '22%' }
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Immanuel Kant',
    years: '1724-1804',
    warning: '你的理由呢?',
    intro: '用理性批判质问你的道德',
    quote: '"头顶星空,心中道德律"',
    portrait: '/portrait-minimal-kant.png',
    color: '#F39C12',
    position: { bottom: '25%', right: '20%' }
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Sigmund Freud',
    years: '1856-1939',
    warning: '你在逃避什么',
    intro: '用精神分析挖出你的潜意识',
    quote: '"梦是通往潜意识的捷径"',
    portrait: '/portrait-minimal-freud.png',
    color: '#1ABC9C',
    position: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
  }
];

// 生成星星
const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    top: Math.random() * 100,
    left: Math.random() * 100,
    opacity: Math.random() * 0.8 + 0.2,
    twinkle: Math.random() * 3 + 2
  }));
};

// 生成星云
const generateNebulas = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 400 + 200,
    top: Math.random() * 100,
    left: Math.random() * 100,
    opacity: Math.random() * 0.15 + 0.05,
    blur: Math.random() * 100 + 50,
    color: ['#4A90E2', '#9B59B6', '#E74C3C', '#1ABC9C'][Math.floor(Math.random() * 4)]
  }));
};

// 生成流星
interface Meteor {
  id: number;
  top: number;
  left: number;
  angle: number;
  duration: number;
  delay: number;
}

export default function SelectPhilosopher() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [stars] = useState(generateStars(200));
  const [nebulas] = useState(generateNebulas(5));
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // 跟踪鼠标位置
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 定期生成流星
  useEffect(() => {
    const interval = setInterval(() => {
      const newMeteor: Meteor = {
        id: Date.now(),
        top: Math.random() * 50,
        left: Math.random() * 100,
        angle: Math.random() * 30 + 30,
        duration: Math.random() * 1 + 0.5,
        delay: 0
      };
      setMeteors(prev => [...prev.slice(-10), newMeteor]);
    }, 1500); // 更频繁的流星

    return () => clearInterval(interval);
  }, []);

  const handleClick = (id: string) => {
    window.location.href = `/chat/${id}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 bg-black/50 backdrop-blur-md z-50 border-b border-white/10">
        <div className="px-8 py-4 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3 group">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white">毒舌哲学家</span>
              <span className="text-[10px] tracking-[0.2em] text-gray-400">THE TOXIC PHILOSOPHER</span>
            </div>
          </a>
          <div className="flex gap-8 text-base text-white">
            <a href="/" className="relative group hover:text-blue-400 transition-colors">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="/design" className="relative group hover:text-blue-400 transition-colors">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20" target="_blank" rel="noopener noreferrer" className="relative group hover:text-blue-400 transition-colors">
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://teko.woa.com/event/ai-agent/246" target="_blank" rel="noopener noreferrer" className="relative group hover:text-blue-400 transition-colors">
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 星空背景 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 星星 */}
        {stars.map(star => (
          <div
            key={`star-${star.id}`}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              top: `${star.top}%`,
              left: `${star.left}%`,
              opacity: star.opacity,
              animationDuration: `${star.twinkle}s`,
              boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8)`
            }}
          />
        ))}

        {/* 星云 */}
        {nebulas.map(nebula => (
          <div
            key={`nebula-${nebula.id}`}
            className="absolute rounded-full animate-nebula-drift"
            style={{
              width: `${nebula.size}px`,
              height: `${nebula.size}px`,
              top: `${nebula.top}%`,
              left: `${nebula.left}%`,
              background: `radial-gradient(circle, ${nebula.color}40 0%, transparent 70%)`,
              opacity: nebula.opacity,
              filter: `blur(${nebula.blur}px)`,
              animationDuration: `${Math.random() * 30 + 20}s`
            }}
          />
        ))}

        {/* 流星 */}
        {meteors.map(meteor => (
          <div
            key={`meteor-${meteor.id}`}
            className="absolute animate-meteor"
            style={{
              top: `${meteor.top}%`,
              left: `${meteor.left}%`,
              transform: `rotate(${meteor.angle}deg)`,
              animationDuration: `${meteor.duration}s`,
              animationDelay: `${meteor.delay}s`
            }}
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_15px_3px_rgba(255,255,255,0.9)]">
              <div className="absolute top-0 left-0 w-60 h-1 bg-gradient-to-r from-white via-blue-200 to-transparent opacity-80"></div>
              {/* 流星粒子尾迹 */}
              <div className="absolute top-0 left-0 w-40 h-0.5 bg-gradient-to-r from-cyan-300 to-transparent opacity-60 blur-sm"></div>
            </div>
          </div>
        ))}
        
        {/* 浮动粒子 */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full bg-white/40 animate-particle-float"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 20 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
              filter: 'blur(1px)'
            }}
          />
        ))}
        
        {/* 能量波纹 */}
        {hoveredId && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <div
                key={`wave-${i}`}
                className="absolute rounded-full border-2 border-white/20 animate-energy-wave"
                style={{
                  width: '100px',
                  height: '100px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  animationDelay: `${i * 0.5}s`
                }}
              />
            ))}
          </div>
        )}
        
        {/* 鼠标跟随光效 */}
        <div 
          className="fixed w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-screen transition-opacity duration-300"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(100,200,255,0.3) 50%, transparent 100%)',
            filter: 'blur(8px)',
            opacity: hoveredId ? 0.8 : 0.3
          }}
        />
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-16 px-8">
        {/* 标题 */}
        <div className="text-center mb-20 animate-fade-in-down">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            选择你的哲学导师
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            五位思想之光,在宇宙中等待
          </p>
        </div>

        {/* 哲学家星球系统 */}
        <div className="relative w-full max-w-7xl mx-auto" style={{ height: '700px' }}>
          {philosophers.map((phil, index) => {
            const isHovered = hoveredId === phil.id;
            const isOtherHovered = hoveredId && hoveredId !== phil.id;

            return (
              <div
                key={phil.id}
                className="absolute cursor-pointer transition-all duration-1000 ease-out"
                style={{
                  ...phil.position,
                  zIndex: isHovered ? 30 : 10,
                  filter: isOtherHovered ? 'blur(2px)' : 'blur(0px)'
                }}
                onMouseEnter={() => setHoveredId(phil.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleClick(phil.id)}
              >
                {/* 星球容器 */}
                <div className={`relative transition-all duration-1000 ${
                  isOtherHovered ? 'opacity-30 scale-75' : 'opacity-100 scale-100'
                }`}>
                  
                  {/* 外层光环 */}
                  <div 
                    className="absolute rounded-full animate-pulse-glow"
                    style={{
                      width: isHovered ? '350px' : '200px',
                      height: isHovered ? '350px' : '200px',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      background: `radial-gradient(circle, ${phil.color}60 0%, ${phil.color}30 30%, transparent 70%)`,
                      opacity: isHovered ? 0.8 : 0.4,
                      filter: 'blur(20px)',
                      transition: 'all 1s ease-out',
                      animationDelay: `${index * 0.2}s`
                    }}
                  />

                  {/* 中层光晕 */}
                  <div 
                    className="absolute rounded-full"
                    style={{
                      width: isHovered ? '280px' : '160px',
                      height: isHovered ? '280px' : '160px',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      background: `radial-gradient(circle, ${phil.color}80 0%, ${phil.color}40 40%, transparent 70%)`,
                      opacity: isHovered ? 0.6 : 0.3,
                      filter: 'blur(15px)',
                      transition: 'all 1s ease-out'
                    }}
                  />

                  {/* 光环系统 */}
                  {isHovered && (
                    <>
                      {/* 外层旋转光环 */}
                      <div 
                        className="absolute rounded-full border-2 animate-rotate-slow"
                        style={{
                          width: '300px',
                          height: '300px',
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%) rotateX(70deg)',
                          borderColor: `${phil.color}60`,
                          boxShadow: `0 0 20px ${phil.color}80, inset 0 0 20px ${phil.color}40`
                        }}
                      />
                      {/* 中层旋转光环 */}
                      <div 
                        className="absolute rounded-full border-2 animate-rotate-reverse"
                        style={{
                          width: '260px',
                          height: '260px',
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%) rotateX(75deg)',
                          borderColor: `${phil.color}40`,
                          boxShadow: `0 0 15px ${phil.color}60`
                        }}
                      />
                    </>
                  )}

                  {/* 星球主体 */}
                  <div 
                    className={`relative rounded-full overflow-hidden transition-all duration-1000 ${
                      isHovered ? 'shadow-[0_0_60px_20px] ring-4 ring-white/30 animate-planet-rotate' : 'shadow-[0_0_30px_10px]'
                    }`}
                    style={{
                      width: isHovered ? '220px' : '120px',
                      height: isHovered ? '220px' : '120px',
                      background: `
                        radial-gradient(circle at 30% 30%, ${phil.color}FF 0%, ${phil.color}DD 20%, ${phil.color}88 50%, ${phil.color}44 100%),
                        linear-gradient(135deg, ${phil.color}40 0%, ${phil.color}60 50%, ${phil.color}80 100%)
                      `,
                      boxShadow: `
                        0 0 ${isHovered ? 60 : 30}px ${isHovered ? 20 : 10}px ${phil.color}80,
                        inset -20px -20px 40px rgba(0,0,0,0.5),
                        inset 20px 20px 40px ${phil.color}40
                      `,
                      border: `3px solid ${phil.color}`,
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    {/* 大气层效果 */}
                    <div 
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, transparent 40%, ${phil.color}20 70%, ${phil.color}40 100%)`,
                        mixBlendMode: 'screen'
                      }}
                    />
                    
                    {/* 高光效果 */}
                    <div 
                      className="absolute rounded-full animate-shimmer"
                      style={{
                        width: '40%',
                        height: '40%',
                        top: '15%',
                        left: '20%',
                        background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)',
                        filter: 'blur(10px)'
                      }}
                    />
                    {/* 内容层 */}
                    <div className="relative w-full h-full z-10">
                      {isHovered ? (
                        <img 
                          src={phil.portrait} 
                          alt={phil.name}
                          className="w-full h-full object-cover animate-fade-in"
                          style={{ 
                            filter: 'brightness(1.3) contrast(1.2) saturate(0)',
                            mixBlendMode: 'luminosity',
                            opacity: 0.9
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div 
                            className="text-3xl md:text-4xl font-bold animate-float-gentle"
                            style={{ 
                              color: '#FFFFFF',
                              textShadow: `
                                0 0 20px ${phil.color},
                                0 0 40px ${phil.color},
                                0 0 60px ${phil.color},
                                2px 2px 4px rgba(0,0,0,0.8)
                              `,
                              animationDelay: `${index * 0.3}s`
                            }}
                          >
                            {phil.name[0]}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 边缘光晕 */}
                    <div 
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow: `inset 0 0 30px ${phil.color}60`,
                        border: `1px solid ${phil.color}80`
                      }}
                    />
                  </div>

                  {/* 连线效果 */}
                  {isHovered && philosophers.filter(p => p.id !== phil.id).map(otherPhil => (
                    <svg 
                      key={`line-${otherPhil.id}`}
                      className="absolute top-0 left-0 w-full h-full pointer-events-none"
                      style={{ zIndex: 1 }}
                    >
                      <line 
                        x1="110px" 
                        y1="110px" 
                        x2="50%" 
                        y2="50%"
                        stroke={phil.color}
                        strokeWidth="1"
                        strokeDasharray="5,5"
                        opacity="0.3"
                        className="animate-dash"
                      />
                    </svg>
                  ))}

                  {/* 名字标签 */}
                  {!isHovered && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 text-center whitespace-nowrap animate-fade-in">
                      <div className="text-base font-medium text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                        {phil.name}
                      </div>
                      <div className="text-sm text-red-400 font-bold mt-2 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                        ⚠️ {phil.warning}
                      </div>
                    </div>
                  )}
                </div>

                {/* 悬停信息卡片 */}
                {isHovered && (
                  <div 
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-12 w-96 bg-gradient-to-br from-black/90 to-gray-900/90 backdrop-blur-xl border-2 p-8 shadow-2xl animate-slide-up rounded-xl overflow-hidden"
                    style={{
                      borderColor: phil.color,
                      boxShadow: `
                        0 0 40px ${phil.color}60,
                        0 20px 60px rgba(0,0,0,0.5),
                        inset 0 0 60px ${phil.color}10
                      `
                    }}
                  >
                    {/* 卡片背景装饰 */}
                    <div 
                      className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20 blur-3xl"
                      style={{ background: phil.color }}
                    />
                    <h3 className="text-3xl font-bold mb-2 text-white">{phil.name}</h3>
                    <p className="text-base text-gray-300 mb-1">{phil.nameEn}</p>
                    <p className="text-sm text-gray-400 mb-6 font-serif">{phil.years}</p>
                    
                    <div className="mb-4 pb-4 border-b border-gray-700">
                      <p className="text-red-400 font-bold text-sm mb-2">⚠️ 毒舌预警: {phil.warning}</p>
                    </div>
                    
                    <p className="text-lg mb-6 leading-relaxed text-gray-200">{phil.intro}</p>
                    
                    <p className="text-base text-gray-300 italic mb-8 border-l-4 pl-4 py-2" style={{ borderColor: phil.color }}>
                      {phil.quote}
                    </p>
                    
                    <button 
                      className="relative w-full text-white py-4 px-6 transition-all duration-300 font-bold text-lg rounded-lg shadow-lg hover:shadow-xl hover:scale-105 overflow-hidden group"
                      style={{
                        background: `linear-gradient(135deg, ${phil.color} 0%, ${phil.color}CC 100%)`,
                        boxShadow: `0 0 20px ${phil.color}80`
                      }}
                    >
                      {/* 按钮光效 */}
                      <div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                      />
                      <span className="relative z-10">准备被怒</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-16 text-gray-400 text-sm animate-fade-in" style={{ animationDelay: '1s' }}>
          <p className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">悬停星球查看详情 · 点击开始对话</p>
        </div>
      </div>

      {/* 动画样式 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }
        
        @keyframes nebula-drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.1); }
          66% { transform: translate(-20px, 30px) scale(0.9); }
        }
        
        @keyframes meteor {
          0% { 
            opacity: 0;
            transform: translateX(0) translateY(0) rotate(var(--angle, 45deg));
          }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { 
            opacity: 0;
            transform: translateX(300px) translateY(300px) rotate(var(--angle, 45deg));
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.05); }
        }
        
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes rotate-slow {
          from { transform: translate(-50%, -50%) rotateX(70deg) rotateZ(0deg); }
          to { transform: translate(-50%, -50%) rotateX(70deg) rotateZ(360deg); }
        }
        
        @keyframes rotate-reverse {
          from { transform: translate(-50%, -50%) rotateX(75deg) rotateZ(360deg); }
          to { transform: translate(-50%, -50%) rotateX(75deg) rotateZ(0deg); }
        }
        
        @keyframes planet-rotate {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(2deg); }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.6; transform: translate(0, 0); }
          50% { opacity: 0.9; transform: translate(5px, 5px); }
        }
        
        @keyframes particle-float {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
          }
          25% { 
            transform: translate(20px, -30px) scale(1.2);
            opacity: 0.6;
          }
          50% { 
            transform: translate(-10px, -60px) scale(0.8);
            opacity: 0.3;
          }
          75% { 
            transform: translate(30px, -40px) scale(1.1);
            opacity: 0.5;
          }
        }
        
        @keyframes energy-wave {
          0% {
            width: 100px;
            height: 100px;
            opacity: 0.6;
          }
          100% {
            width: 500px;
            height: 500px;
            opacity: 0;
          }
        }
        
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-down {
          from { 
            opacity: 0;
            transform: translateY(-30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateX(-50%) translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
        
        .animate-twinkle {
          animation: twinkle ease-in-out infinite;
        }
        
        .animate-nebula-drift {
          animation: nebula-drift ease-in-out infinite;
        }
        
        .animate-meteor {
          animation: meteor linear forwards;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow ease-in-out infinite 3s;
        }
        
        .animate-float-gentle {
          animation: float-gentle ease-in-out infinite 4s;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        
        .animate-rotate-slow {
          animation: rotate-slow 20s linear infinite;
        }
        
        .animate-rotate-reverse {
          animation: rotate-reverse 15s linear infinite;
        }
        
        .animate-planet-rotate {
          animation: planet-rotate 8s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        
        .animate-particle-float {
          animation: particle-float ease-in-out infinite;
        }
        
        .animate-energy-wave {
          animation: energy-wave 3s ease-out infinite;
        }
        
        .animate-dash {
          animation: dash 1s linear infinite;
        }
      `}</style>
    </div>
  );
}

