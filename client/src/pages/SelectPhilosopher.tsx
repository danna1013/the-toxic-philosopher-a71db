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

export default function SelectPhilosopher() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleClick = (id: string) => {
    window.location.href = `/chat/${id}`;
  };

  return (
    <div className={`min-h-screen bg-white text-black overflow-hidden relative transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* 导航栏 - 与首页完全一致 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="px-8 py-5 flex items-center justify-between">
          <a href="/" className="flex flex-col gap-0.5 hover:opacity-70 transition-opacity">
            <div className="text-lg font-bold tracking-wide">毒舌哲学家</div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-gray-500">THE TOXIC PHILOSOPHER</div>
          </a>
          <div className="flex items-center gap-8">
            <a href="/" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="/about" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://help.manus.im" target="_blank" rel="noopener noreferrer" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="https://help.manus.im" target="_blank" rel="noopener noreferrer" className="relative text-base text-gray-600 hover:text-black transition-colors group">
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 背景装饰层 - 与首页一致的极简几何图案 */}
      <div className="absolute inset-0 pointer-events-none">
        {/* 第一层: 极浅网格纹理 */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)',
          backgroundSize: '60px 60px'
        }}></div>
        
        {/* 第二层: 大型几何图案 (远景) */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-[10%] left-[8%] w-40 h-40 border border-black rounded-full animate-float-slow"></div>
          <div className="absolute top-[15%] right-[12%] w-32 h-32 border border-black rotate-12 animate-rotate-slow"></div>
          <div className="absolute bottom-[20%] left-[10%] w-48 h-48 border border-black rounded-full animate-float-slower"></div>
          <div className="absolute bottom-[15%] right-[8%] w-36 h-36 border border-black rotate-45 animate-rotate-slower"></div>
        </div>
        
        {/* 第三层: 中型几何图案 (中景) */}
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="absolute top-[25%] left-[20%] w-24 h-24 border border-black rounded-full animate-float"></div>
          <div className="absolute top-[35%] right-[18%] w-20 h-20 border border-black rotate-[18deg] animate-rotate"></div>
          <div className="absolute bottom-[30%] left-[25%] w-28 h-28 border border-black rounded-full animate-float-slow"></div>
          <div className="absolute bottom-[40%] right-[22%] w-22 h-22 border border-black rotate-[-22deg] animate-rotate-slow"></div>
        </div>
        
        {/* 第四层: 小型装饰 (近景) */}
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-[18%] left-[28%] w-3 h-3 bg-black rounded-full animate-pulse-subtle"></div>
          <div className="absolute top-[42%] right-[32%] w-4 h-4 bg-black rounded-full animate-pulse-subtle" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-[28%] left-[42%] w-3 h-3 bg-black rounded-full animate-pulse-subtle" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-[22%] left-[45%] w-20 h-px bg-black rotate-[25deg]"></div>
          <div className="absolute bottom-[38%] right-[38%] w-24 h-px bg-black rotate-[-35deg]"></div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-16 px-8">
        {/* 标题 */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-6xl font-bold mb-6 text-black">
            选择你的哲学导师
          </h1>
          <p className="text-xl text-gray-500 tracking-wide">
            五位思想之光,在此等待
          </p>
        </div>

        {/* 哲学家星球 */}
        <div className="relative w-full max-w-6xl mx-auto" style={{ minHeight: '600px' }}>
          {philosophers.map((phil) => {
            const isHovered = hoveredId === phil.id;
            
            return (
              <div
                key={phil.id}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  ...phil.position,
                  transform: isHovered ? 'translate(-50%, -50%) scale(1.1)' : 'translate(-50%, -50%)',
                  zIndex: isHovered ? 30 : 10,
                  filter: hoveredId && !isHovered ? 'opacity(0.3) blur(2px)' : 'none'
                }}
                onMouseEnter={() => setHoveredId(phil.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleClick(phil.id)}
              >
                <div className="relative">
                  {/* 星球主体 */}
                  <div 
                    className="relative transition-all duration-700"
                    style={{
                      width: isHovered ? '280px' : '140px',
                      height: isHovered ? '280px' : '140px'
                    }}
                  >
                    {/* 椭圆光圈 - 银色 */}
                    {isHovered && (
                      <>
                        {/* 外层椭圆光圈 */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div 
                            className="border border-gray-300 rounded-full animate-orbit-ring-1"
                            style={{
                              width: '360px',
                              height: '140px',
                              transformStyle: 'preserve-3d',
                              transform: 'rotateX(75deg)'
                            }}
                          />
                        </div>
                        {/* 内层椭圆光圈 */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div 
                            className="border border-gray-400 rounded-full animate-orbit-ring-2"
                            style={{
                              width: '300px',
                              height: '120px',
                              transformStyle: 'preserve-3d',
                              transform: 'rotateX(75deg)'
                            }}
                          />
                        </div>
                      </>
                    )}

                    {/* 星球本体 - 银色/浅灰色 */}
                    <div 
                      className="relative w-full h-full rounded-full overflow-hidden transition-all duration-700 border-2 border-gray-400"
                      style={{
                        background: `
                          radial-gradient(circle at 35% 35%, #f5f5f5 0%, #e5e5e5 25%, #d4d4d4 50%, #a3a3a3 75%, #737373 100%)
                        `,
                        boxShadow: `
                          0 0 40px rgba(0,0,0,0.1),
                          inset -20px -20px 60px rgba(0,0,0,0.2),
                          inset 20px 20px 60px rgba(255,255,255,0.5)
                        `
                      }}
                    >
                      {/* 高光 */}
                      <div 
                        className="absolute top-[20%] left-[30%] w-[40%] h-[40%] rounded-full opacity-60 blur-2xl"
                        style={{
                          background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)'
                        }}
                      />

                      {/* 肖像或首字 */}
                      {isHovered ? (
                        <div className="absolute inset-0 flex items-center justify-center animate-fade-in">
                          <img 
                            src={`/portrait-minimal-${phil.id}.png`}
                            alt={phil.name}
                            className="w-[75%] h-[75%] object-contain opacity-80"
                            style={{
                              filter: 'grayscale(100%) contrast(1.1)'
                            }}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span 
                            className="text-6xl font-bold text-gray-700"
                          >
                            {phil.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 未悬停时只显示完整名字 */}
                  {!isHovered && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 text-center whitespace-nowrap animate-fade-in">
                      <div className="text-2xl font-bold mb-2 text-black">
                        {phil.name}
                      </div>
                      <div className="text-sm text-gray-500 tracking-wider">
                        {phil.fullName}
                      </div>
                    </div>
                  )}

                  {/* 悬停信息面板 - 极简黑白风格 */}
                  {isHovered && (
                    <div 
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-16 w-[420px] bg-white border-2 border-black p-10 shadow-2xl animate-slide-up rounded-none"
                    >
                      {/* 顶部装饰线 */}
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 bg-black"></div>
                        <div className="flex-1 h-px bg-black"></div>
                        <div className="w-2 h-2 bg-black"></div>
                      </div>

                      {/* 中文名 */}
                      <h3 className="text-5xl font-bold mb-3 text-black">
                        {phil.name}
                      </h3>
                      {/* 英文全名 */}
                      <p className="text-xl text-gray-600 mb-2 tracking-wide font-light">{phil.fullName}</p>
                      {/* 年代 */}
                      <p className="text-sm text-gray-500 mb-8 font-mono">{phil.years}</p>
                      
                      {/* 警告标签 */}
                      <div className="inline-block px-6 py-3 border-2 border-black mb-8 font-bold text-base bg-black text-white">
                        ⚠️ 毒舌预警: {phil.warning}
                      </div>

                      {/* 分隔线 */}
                      <div className="h-px bg-black mb-8"></div>

                      {/* 描述 */}
                      <p className="text-gray-700 mb-8 leading-relaxed text-base">
                        {phil.description}
                      </p>

                      {/* 名言 */}
                      <blockquote className="border-l-4 border-black pl-6 py-4 mb-10 italic text-gray-600 text-sm leading-relaxed bg-gray-50">
                        {phil.quote}
                      </blockquote>

                      {/* 按钮 */}
                      <button 
                        className="w-full bg-black text-white py-5 px-10 transition-all duration-300 font-bold text-xl hover:bg-gray-800 hover:shadow-lg"
                      >
                        准备被怼 →
                      </button>

                      {/* 底部装饰线 */}
                      <div className="flex items-center gap-2 mt-6">
                        <div className="w-2 h-2 bg-black"></div>
                        <div className="flex-1 h-px bg-black"></div>
                        <div className="w-2 h-2 bg-black"></div>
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
            <span className="inline-block w-1.5 h-1.5 bg-gray-400"></span>
            悬停星球查看详情 · 点击开始对话
            <span className="inline-block w-1.5 h-1.5 bg-gray-400"></span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes rotate-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes rotate-slower {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse-subtle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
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
        
        @keyframes orbit-ring-1 {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(360deg); }
        }
        
        @keyframes orbit-ring-2 {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(-360deg); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        
        .animate-float-slower {
          animation: float-slower 16s ease-in-out infinite;
        }
        
        .animate-rotate {
          animation: rotate 20s linear infinite;
        }
        
        .animate-rotate-slow {
          animation: rotate-slow 30s linear infinite;
        }
        
        .animate-rotate-slower {
          animation: rotate-slower 40s linear infinite;
        }
        
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
        
        .animate-orbit-ring-1 {
          animation: orbit-ring-1 30s linear infinite;
        }
        
        .animate-orbit-ring-2 {
          animation: orbit-ring-2 25s linear infinite;
        }
      `}</style>
    </div>
  );
}

