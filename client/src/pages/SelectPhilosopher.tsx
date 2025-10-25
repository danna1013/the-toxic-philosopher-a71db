import { useState, useEffect } from 'react';

const philosophers = [
  {
    id: 'socrates',
    name: '苏格拉底',
    fullName: 'Socrates',
    size: 'large', // 180px
    position: { top: '35%', left: '15%' }
  },
  {
    id: 'nietzsche',
    name: '尼采',
    fullName: 'Friedrich Nietzsche',
    size: 'medium', // 140px
    position: { top: '20%', right: '20%' }
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    fullName: 'Ludwig Wittgenstein',
    size: 'large', // 180px
    position: { top: '50%', left: '45%' }
  },
  {
    id: 'kant',
    name: '康德',
    fullName: 'Immanuel Kant',
    size: 'small', // 100px
    position: { top: '60%', right: '15%' }
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    fullName: 'Sigmund Freud',
    size: 'medium', // 140px
    position: { top: '70%', left: '25%' }
  }
];

export default function SelectPhilosopher() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  // 生成星星
  const stars = Array.from({ length: 200 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    hasCross: Math.random() > 0.9 // 10%的星星有十字光芒
  }));

  // 生成流动曲线路径
  const generateFlowingPath = (index: number) => {
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    const curves = [];
    
    let x = startX;
    let y = startY;
    
    for (let i = 0; i < 8; i++) {
      const dx = (Math.random() - 0.5) * 30;
      const dy = (Math.random() - 0.5) * 30;
      const cx1 = x + (Math.random() - 0.5) * 20;
      const cy1 = y + (Math.random() - 0.5) * 20;
      const cx2 = x + dx + (Math.random() - 0.5) * 20;
      const cy2 = y + dy + (Math.random() - 0.5) * 20;
      
      curves.push(`C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x + dx} ${y + dy}`);
      x += dx;
      y += dy;
    }
    
    return `M ${startX} ${startY} ${curves.join(' ')}`;
  };

  const flowingPaths = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    path: generateFlowingPath(i),
    opacity: Math.random() * 0.3 + 0.1
  }));

  const getSizeInPx = (size: string) => {
    switch (size) {
      case 'large': return 180;
      case 'medium': return 140;
      case 'small': return 100;
      default: return 140;
    }
  };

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
        {/* SVG流动曲线 */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {flowingPaths.map(flow => (
            <path
              key={flow.id}
              d={flow.path}
              fill="none"
              stroke="white"
              strokeWidth="0.05"
              opacity={flow.opacity}
              className="animate-flow-drift"
              style={{ animationDelay: `${flow.id * 0.5}s` }}
            />
          ))}
        </svg>

        {/* 星星 */}
        {stars.map(star => (
          <div
            key={star.id}
            className="absolute"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`
            }}
          >
            {/* 星星圆点 */}
            <div
              className="bg-white rounded-full"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`
              }}
            />
            {/* 十字光芒 */}
            {star.hasCross && (
              <>
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"
                  style={{
                    width: `${star.size * 3}px`,
                    height: '1px'
                  }}
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"
                  style={{
                    width: '1px',
                    height: `${star.size * 3}px`
                  }}
                />
              </>
            )}
          </div>
        ))}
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
        <div className="relative w-full max-w-6xl mx-auto" style={{ minHeight: '700px' }}>
          {philosophers.map((phil, index) => {
            const sizeInPx = getSizeInPx(phil.size);
            
            return (
              <div
                key={phil.id}
                className="absolute transition-all duration-700 cursor-pointer animate-planet-enter"
                style={{
                  ...phil.position,
                  transform: 'translate(-50%, -50%)',
                  animationDelay: `${index * 0.15}s`
                }}
              >
                <div className="relative">
                  {/* 星球主体 */}
                  <div 
                    className="relative animate-planet-float"
                    style={{
                      width: `${sizeInPx}px`,
                      height: `${sizeInPx}px`,
                      animationDelay: `${index * 0.3}s`
                    }}
                  >
                    {/* 椭圆光圈 */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div 
                        className="border border-white/60 rounded-full animate-ring-rotate"
                        style={{
                          width: `${sizeInPx * 1.8}px`,
                          height: `${sizeInPx * 0.6}px`,
                          transformStyle: 'preserve-3d',
                          transform: 'rotateX(75deg)',
                          animationDelay: `${index * 0.2}s`
                        }}
                      />
                    </div>

                    {/* 星球核心(带同心圆纹理) */}
                    <div 
                      className="relative w-full h-full rounded-full overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 50%, #c0c0c0 100%)',
                        boxShadow: `
                          0 0 30px rgba(255,255,255,0.3),
                          inset -15px -15px 40px rgba(0,0,0,0.2),
                          inset 15px 15px 40px rgba(255,255,255,0.3)
                        `
                      }}
                    >
                      {/* 同心圆纹理 */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                        {Array.from({ length: 40 }, (_, i) => {
                          const radius = (i + 1) * 2.5;
                          return (
                            <circle
                              key={i}
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="none"
                              stroke="black"
                              strokeWidth="0.15"
                              opacity={0.15 + (i % 3) * 0.05}
                            />
                          );
                        })}
                      </svg>

                      {/* 首字 */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span 
                          className="font-bold text-black"
                          style={{
                            fontSize: `${sizeInPx * 0.35}px`
                          }}
                        >
                          {phil.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 名字 */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 text-center whitespace-nowrap animate-fade-in">
                    <div 
                      className="font-bold mb-1 text-white"
                      style={{
                        fontSize: `${sizeInPx * 0.12}px`
                      }}
                    >
                      {phil.name}
                    </div>
                    <div 
                      className="text-gray-400 tracking-wider"
                      style={{
                        fontSize: `${sizeInPx * 0.08}px`
                      }}
                    >
                      {phil.fullName}
                    </div>
                  </div>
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
        /* 流动曲线动画 */
        @keyframes flow-drift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(2%, -2%); }
        }
        
        .animate-flow-drift {
          animation: flow-drift 20s ease-in-out infinite;
        }

        /* 星球浮动 */
        @keyframes planet-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-planet-float {
          animation: planet-float 6s ease-in-out infinite;
        }

        /* 星球进入 */
        @keyframes planet-enter {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          60% { transform: translate(-50%, -50%) scale(1.1); }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        .animate-planet-enter {
          animation: planet-enter 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        /* 光圈旋转 */
        @keyframes ring-rotate {
          0% { transform: rotateX(75deg) rotateZ(0deg); }
          100% { transform: rotateX(75deg) rotateZ(360deg); }
        }
        
        .animate-ring-rotate {
          animation: ring-rotate 40s linear infinite;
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards 0.5s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}

