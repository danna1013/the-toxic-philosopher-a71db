import { useState } from 'react';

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
    position: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
  }
];

// 生成随机抽象星球/圆点
const generatePlanets = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 120 + 30,
    top: Math.random() * 100,
    left: Math.random() * 100,
    opacity: Math.random() * 0.04 + 0.01,
    duration: Math.random() * 60 + 40
  }));
};

export default function SelectPhilosopher() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const planets = generatePlanets(15);

  const handleClick = (id: string) => {
    window.location.href = `/chat/${id}`;
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50 border-b border-black/5">
        <div className="px-8 py-4 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3 group">
            <div className="flex flex-col">
              <span className="text-lg font-bold">毒舌哲学家</span>
              <span className="text-[10px] tracking-[0.2em] text-gray-600">THE TOXIC PHILOSOPHER</span>
            </div>
          </a>
          <div className="flex gap-8 text-base">
            <a href="/" className="relative group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="/design" className="relative group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20" target="_blank" rel="noopener noreferrer" className="relative group">
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://teko.woa.com/event/ai-agent/246" target="_blank" rel="noopener noreferrer" className="relative group">
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 背景宇宙 - 抽象黑色圆点/星球 */}
      {planets.map(planet => (
        <div
          key={`planet-${planet.id}`}
          className="absolute rounded-full bg-black animate-float pointer-events-none"
          style={{
            width: `${planet.size}px`,
            height: `${planet.size}px`,
            top: `${planet.top}%`,
            left: `${planet.left}%`,
            opacity: planet.opacity,
            animationDuration: `${planet.duration}s`,
            animationDelay: `${planet.id * 0.5}s`
          }}
        />
      ))}

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-16 px-8">
        {/* 标题 */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">选择你的哲学导师</h1>
          <p className="text-xl md:text-2xl text-gray-600">五位思想之光,在宇宙中等待</p>
        </div>

        {/* 哲学家光点宇宙 */}
        <div className="relative w-full max-w-7xl mx-auto" style={{ height: '700px' }}>
          {philosophers.map((phil, index) => {
            const isHovered = hoveredId === phil.id;
            const isOtherHovered = hoveredId && hoveredId !== phil.id;

            return (
              <div
                key={phil.id}
                className="absolute cursor-pointer transition-all duration-700"
                style={{
                  ...phil.position,
                  zIndex: isHovered ? 30 : 10
                }}
                onMouseEnter={() => setHoveredId(phil.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleClick(phil.id)}
              >
                {/* 光点容器 */}
                <div className={`relative transition-all duration-700 ${
                  isOtherHovered ? 'opacity-20 scale-75' : 'opacity-100 scale-100'
                }`}>
                  
                  {/* 外层光晕 - 径向渐变 */}
                  <div 
                    className={`absolute rounded-full transition-all duration-700 animate-breathe ${
                      isHovered ? 'opacity-80' : 'opacity-60'
                    }`}
                    style={{
                      width: isHovered ? '280px' : '180px',
                      height: isHovered ? '280px' : '180px',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(220,220,220,0.4) 30%, rgba(180,180,180,0.1) 60%, transparent 100%)',
                      boxShadow: isHovered 
                        ? '0 0 100px rgba(0,0,0,0.15), 0 0 60px rgba(0,0,0,0.1)' 
                        : '0 0 60px rgba(0,0,0,0.08)',
                      animationDelay: `${index * 0.3}s`
                    }}
                  />

                  {/* 中心光点/肖像 */}
                  <div 
                    className={`relative rounded-full bg-white border-2 border-black flex items-center justify-center overflow-hidden transition-all duration-700 ${
                      isHovered ? 'shadow-2xl' : 'shadow-lg'
                    }`}
                    style={{
                      width: isHovered ? '200px' : '80px',
                      height: isHovered ? '200px' : '80px'
                    }}
                  >
                    {isHovered ? (
                      <img 
                        src={phil.portrait} 
                        alt={phil.name}
                        className="w-full h-full object-cover animate-fade-in"
                      />
                    ) : (
                      <div className="text-xl md:text-2xl font-bold animate-breathe" style={{ animationDelay: `${index * 0.2}s` }}>
                        {phil.name[0]}
                      </div>
                    )}
                  </div>

                  {/* 名字标签 - 始终显示 */}
                  {!isHovered && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 text-center whitespace-nowrap animate-fade-in">
                      <div className="text-sm font-medium">{phil.name}</div>
                      <div className="text-xs text-red-600 font-bold mt-1">{phil.warning}</div>
                    </div>
                  )}
                </div>

                {/* 悬停信息卡片 */}
                {isHovered && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-96 bg-white border-2 border-black p-8 shadow-2xl animate-fade-in-up">
                    <h3 className="text-3xl font-bold mb-2">{phil.name}</h3>
                    <p className="text-base text-gray-600 mb-1">{phil.nameEn}</p>
                    <p className="text-sm text-gray-500 mb-6 font-serif">{phil.years}</p>
                    
                    <div className="mb-4 pb-4 border-b border-gray-200">
                      <p className="text-red-600 font-bold text-sm mb-2">⚠️ 毒舌预警: {phil.warning}</p>
                    </div>
                    
                    <p className="text-lg mb-6 leading-relaxed">{phil.intro}</p>
                    
                    <p className="text-base text-gray-700 italic mb-8 border-l-4 border-black pl-4 py-2">{phil.quote}</p>
                    
                    <button className="w-full bg-black text-white py-4 px-6 hover:bg-gray-800 transition-colors duration-300 font-bold text-lg">
                      准备被怼
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-16 text-gray-500 text-sm animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <p>悬停光点查看详情 · 点击开始对话</p>
        </div>
      </div>

      {/* 动画样式 */}
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px); 
          }
          33% { 
            transform: translateY(-30px) translateX(20px); 
          }
          66% { 
            transform: translateY(15px) translateX(-15px); 
          }
        }
        
        @keyframes breathe {
          0%, 100% { 
            transform: scale(1); 
            opacity: 1;
          }
          50% { 
            transform: scale(1.08); 
            opacity: 0.85;
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { 
            opacity: 0;
            transform: translateX(-50%) translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
        
        .animate-float {
          animation: float linear infinite;
        }
        
        .animate-breathe {
          animation: breathe 4s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
