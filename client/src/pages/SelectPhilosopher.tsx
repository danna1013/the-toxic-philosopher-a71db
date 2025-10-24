import { useState, useEffect } from 'react';

const philosophers = [
  {
    id: 'socrates',
    name: '苏格拉底',
    fullName: 'Socrates',
    years: '前470-前399',
    warning: '你真的懂吗?',
    description: '用反问法拆穿你的自以为是',
    quote: '"未经审视的人生不值得过"',
    position: { top: '45%', left: '20%' }
  },
  {
    id: 'nietzsche',
    name: '尼采',
    fullName: 'Friedrich Nietzsche',
    years: '1844-1900',
    warning: '别这么平庸',
    description: '用超人哲学碾压你的平庸',
    quote: '"上帝已死"',
    position: { top: '25%', right: '25%' }
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    fullName: 'Ludwig Wittgenstein',
    years: '1889-1951',
    warning: '你在说废话',
    description: '用语言哲学揭露你的逻辑混乱',
    quote: '"凡能够说的,都能够说清楚"',
    position: { top: '55%', left: '50%' }
  },
  {
    id: 'kant',
    name: '康德',
    fullName: 'Immanuel Kant',
    years: '1724-1804',
    warning: '你的理由呢?',
    description: '用理性批判质疑你的每个论断',
    quote: '"有两样东西,越思考越敬畏"',
    position: { top: '65%', right: '20%' }
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    fullName: 'Sigmund Freud',
    years: '1856-1939',
    warning: '你在逃避什么',
    description: '用精神分析挖出你的潜意识',
    quote: '"梦是通往潜意识的捷径"',
    position: { top: '70%', left: '15%' }
  }
];

interface Meteor {
  id: number;
  startX: number;
  startY: number;
  angle: number;
  duration: number;
}

export default function SelectPhilosopher() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  // 流星生成
  useEffect(() => {
    const generateMeteor = () => {
      const newMeteor: Meteor = {
        id: Date.now(),
        startX: Math.random() * 100,
        startY: Math.random() * 50,
        angle: Math.random() * 60 - 30, // -30 to 30 degrees
        duration: Math.random() * 1 + 1.5 // 1.5-2.5s
      };
      
      setMeteors(prev => [...prev, newMeteor]);
      
      // 移除已完成的流星
      setTimeout(() => {
        setMeteors(prev => prev.filter(m => m.id !== newMeteor.id));
      }, newMeteor.duration * 1000);
    };

    const interval = setInterval(generateMeteor, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = (id: string) => {
    window.location.href = `/chat/${id}`;
  };

  // 生成星星
  const stars = Array.from({ length: 350 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.3,
    delay: Math.random() * 3,
    layer: i < 200 ? 'far' : i < 300 ? 'mid' : 'near'
  }));

  return (
    <div className={`min-h-screen bg-black text-white overflow-hidden relative transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="px-8 py-5 flex items-center justify-between">
          <a href="/" className="flex flex-col gap-0.5 hover:opacity-70 transition-opacity">
            <div className="text-lg font-bold tracking-wide text-white">毒舌哲学家</div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-gray-400">THE TOXIC PHILOSOPHER</div>
          </a>
          <div className="flex items-center gap-8">
            <a href="/" className="relative text-base text-gray-400 hover:text-white transition-colors group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="/about" className="relative text-base text-gray-400 hover:text-white transition-colors group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 宇宙背景 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* 星星 */}
        {stars.map(star => (
          <div
            key={star.id}
            className={`absolute rounded-full bg-white animate-twinkle-${star.layer}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${star.delay}s`
            }}
          />
        ))}

        {/* 流星 */}
        {meteors.map(meteor => (
          <div
            key={meteor.id}
            className="absolute"
            style={{
              left: `${meteor.startX}%`,
              top: `${meteor.startY}%`,
              transform: `rotate(${meteor.angle}deg)`
            }}
          >
            <div 
              className="w-1 h-1 bg-white rounded-full"
              style={{
                animation: `meteor-move ${meteor.duration}s linear forwards`,
                boxShadow: '0 0 6px 2px rgba(255,255,255,0.8)'
              }}
            >
              {/* 流星尾迹 */}
              <div 
                className="absolute right-0 top-1/2 -translate-y-1/2 h-px"
                style={{
                  width: '80px',
                  background: 'linear-gradient(to left, rgba(255,255,255,0.9), transparent)',
                  animation: `meteor-tail ${meteor.duration}s linear forwards`
                }}
              />
            </div>
          </div>
        ))}

        {/* 星云/光雾 */}
        <div className="absolute top-[20%] left-[15%] w-96 h-96 bg-white/[0.02] rounded-full blur-3xl animate-nebula-1" />
        <div className="absolute top-[60%] right-[20%] w-80 h-80 bg-white/[0.03] rounded-full blur-3xl animate-nebula-2" />
        <div className="absolute bottom-[30%] left-[40%] w-72 h-72 bg-white/[0.02] rounded-full blur-3xl animate-nebula-3" />
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-16 px-8">
        {/* 标题 */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-6xl font-bold mb-6 text-white">
            选择你的哲学导师
          </h1>
          <p className="text-xl text-gray-400 tracking-wide">
            五位思想之光,在宇宙中等待
          </p>
        </div>

        {/* 哲学家星球 */}
        <div className="relative w-full max-w-6xl mx-auto" style={{ minHeight: '600px' }}>
          {philosophers.map((phil, index) => {
            const isHovered = hoveredId === phil.id;
            
            return (
              <div
                key={phil.id}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  ...phil.position,
                  transform: isHovered ? 'translate(-50%, -50%) scale(1.2)' : 'translate(-50%, -50%)',
                  zIndex: isHovered ? 30 : 10,
                  filter: hoveredId && !isHovered ? 'opacity(0.3) blur(3px)' : 'none',
                  animationDelay: `${index * 0.2}s`
                }}
                onMouseEnter={() => setHoveredId(phil.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleClick(phil.id)}
              >
                <div className="relative animate-planet-enter">
                  {/* 星球主体 */}
                  <div 
                    className={`relative transition-all duration-700 ${isHovered ? '' : 'animate-planet-breathe'}`}
                    style={{
                      width: isHovered ? '200px' : '120px',
                      height: isHovered ? '200px' : '120px'
                    }}
                  >
                    {/* 外围光晕圈(多层) */}
                    {isHovered && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div
                            key={i}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/20 rounded-full animate-glow-expand"
                            style={{
                              width: `${200 + i * 40}px`,
                              height: `${200 + i * 40}px`,
                              animationDelay: `${i * 0.1}s`
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {/* 主光晕圈(椭圆) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div 
                        className={`border-2 border-white rounded-full ${isHovered ? 'animate-ring-rotate-fast' : 'animate-ring-rotate-slow'}`}
                        style={{
                          width: isHovered ? '320px' : '180px',
                          height: isHovered ? '120px' : '70px',
                          transformStyle: 'preserve-3d',
                          transform: 'rotateX(75deg)',
                          boxShadow: '0 0 20px rgba(255,255,255,0.5)'
                        }}
                      />
                      {/* 内层光晕 */}
                      <div 
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/60 rounded-full ${isHovered ? 'animate-ring-rotate-fast-reverse' : 'animate-ring-rotate-slow-reverse'}`}
                        style={{
                          width: isHovered ? '280px' : '160px',
                          height: isHovered ? '105px' : '60px',
                          transformStyle: 'preserve-3d',
                          transform: 'rotateX(75deg)',
                          boxShadow: '0 0 15px rgba(255,255,255,0.3)'
                        }}
                      />
                    </div>

                    {/* 星球核心 */}
                    <div 
                      className="relative w-full h-full rounded-full bg-white border-2 border-white overflow-hidden"
                      style={{
                        boxShadow: `
                          0 0 40px rgba(255,255,255,0.6),
                          inset -10px -10px 30px rgba(0,0,0,0.3),
                          inset 10px 10px 30px rgba(255,255,255,0.2)
                        `
                      }}
                    >
                      {/* 肖像或首字 */}
                      {isHovered ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-white animate-fade-in">
                          <img 
                            src={`/portrait-minimal-${phil.id}.png`}
                            alt={phil.name}
                            className="w-[70%] h-[70%] object-contain"
                            style={{
                              filter: 'grayscale(100%) contrast(1.2)'
                            }}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-black">
                          <span className="text-4xl font-bold text-white">
                            {phil.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 未悬停时显示名字 */}
                  {!isHovered && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 text-center whitespace-nowrap animate-fade-in">
                      <div className="text-xl font-bold mb-1 text-white">
                        {phil.name}
                      </div>
                      <div className="text-xs text-gray-400 tracking-wider">
                        {phil.fullName}
                      </div>
                    </div>
                  )}

                  {/* 悬停信息面板 */}
                  {isHovered && (
                    <div 
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-12 w-[400px] bg-black/90 border-2 border-white p-8 shadow-2xl animate-slide-up backdrop-blur-sm"
                    >
                      {/* 顶部装饰 */}
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 bg-white"></div>
                        <div className="flex-1 h-px bg-white"></div>
                        <div className="w-2 h-2 bg-white"></div>
                      </div>

                      {/* 名字 */}
                      <h3 className="text-4xl font-bold mb-2 text-white">
                        {phil.name}
                      </h3>
                      <p className="text-lg text-gray-300 mb-1 tracking-wide">{phil.fullName}</p>
                      <p className="text-sm text-gray-500 mb-6 font-mono">{phil.years}</p>
                      
                      {/* 警告 */}
                      <div className="inline-block px-5 py-2 border-2 border-white mb-6 font-bold text-sm bg-white text-black">
                        ⚠️ 毒舌预警: {phil.warning}
                      </div>

                      {/* 分隔线 */}
                      <div className="h-px bg-white mb-6"></div>

                      {/* 描述 */}
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {phil.description}
                      </p>

                      {/* 名言 */}
                      <blockquote className="border-l-4 border-white pl-4 py-3 mb-8 italic text-gray-400 text-sm bg-white/5">
                        {phil.quote}
                      </blockquote>

                      {/* 按钮 */}
                      <button 
                        className="w-full bg-white text-black py-4 px-8 font-bold text-lg hover:bg-gray-200 transition-all duration-300"
                      >
                        准备被怼 →
                      </button>

                      {/* 底部装饰 */}
                      <div className="flex items-center gap-2 mt-6">
                        <div className="w-2 h-2 bg-white"></div>
                        <div className="flex-1 h-px bg-white"></div>
                        <div className="w-2 h-2 bg-white"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-32 text-gray-500 text-sm">
          <p className="flex items-center justify-center gap-2">
            <span className="inline-block w-1.5 h-1.5 bg-gray-600"></span>
            悬停星球查看详情 · 点击开始对话
            <span className="inline-block w-1.5 h-1.5 bg-gray-600"></span>
          </p>
        </div>
      </div>

      <style>{`
        /* 星星闪烁动画 */
        @keyframes twinkle-far {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        @keyframes twinkle-mid {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        
        @keyframes twinkle-near {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        .animate-twinkle-far {
          animation: twinkle-far 4s ease-in-out infinite;
        }
        
        .animate-twinkle-mid {
          animation: twinkle-mid 3s ease-in-out infinite;
        }
        
        .animate-twinkle-near {
          animation: twinkle-near 2s ease-in-out infinite;
        }

        /* 流星动画 */
        @keyframes meteor-move {
          0% { transform: translateX(0) translateY(0); opacity: 1; }
          100% { transform: translateX(300px) translateY(300px); opacity: 0; }
        }
        
        @keyframes meteor-tail {
          0% { opacity: 0.9; }
          100% { opacity: 0; }
        }

        /* 星云漂移 */
        @keyframes nebula-1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -20px); }
        }
        
        @keyframes nebula-2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-25px, 15px); }
        }
        
        @keyframes nebula-3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, 25px); }
        }
        
        .animate-nebula-1 {
          animation: nebula-1 60s ease-in-out infinite;
        }
        
        .animate-nebula-2 {
          animation: nebula-2 70s ease-in-out infinite;
        }
        
        .animate-nebula-3 {
          animation: nebula-3 80s ease-in-out infinite;
        }

        /* 星球动画 */
        @keyframes planet-breathe {
          0%, 100% { transform: scale(0.98); }
          50% { transform: scale(1.02); }
        }
        
        @keyframes planet-enter {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .animate-planet-breathe {
          animation: planet-breathe 4s ease-in-out infinite;
        }
        
        .animate-planet-enter {
          animation: planet-enter 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        /* 光圈旋转 */
        @keyframes ring-rotate-slow {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(360deg); }
        }
        
        @keyframes ring-rotate-slow-reverse {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(-360deg); }
        }
        
        @keyframes ring-rotate-fast {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(360deg); }
        }
        
        @keyframes ring-rotate-fast-reverse {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(-360deg); }
        }
        
        .animate-ring-rotate-slow {
          animation: ring-rotate-slow 40s linear infinite;
        }
        
        .animate-ring-rotate-slow-reverse {
          animation: ring-rotate-slow-reverse 35s linear infinite;
        }
        
        .animate-ring-rotate-fast {
          animation: ring-rotate-fast 20s linear infinite;
        }
        
        .animate-ring-rotate-fast-reverse {
          animation: ring-rotate-fast-reverse 15s linear infinite;
        }

        /* 光晕扩散 */
        @keyframes glow-expand {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: translate(-50%, -50%) scale(1.2); opacity: 0; }
        }
        
        .animate-glow-expand {
          animation: glow-expand 2s ease-out infinite;
        }

        /* 通用动画 */
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translate(-50%, 30px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

