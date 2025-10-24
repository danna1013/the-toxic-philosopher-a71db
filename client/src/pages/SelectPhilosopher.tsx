import { useState } from 'react';

interface Philosopher {
  id: string;
  name: string;
  nameEn: string;
  years: string;
  symbol: string;
  quote: string;
  intro: string;
}

const philosophers: Philosopher[] = [
  {
    id: 'socrates',
    name: '苏格拉底',
    nameEn: 'Socrates',
    years: '前470-前399',
    symbol: '/abstract-socrates.png',
    quote: '你真的懂吗?',
    intro: '用问题拆穿你的自以为是'
  },
  {
    id: 'nietzsche',
    name: '尼采',
    nameEn: 'Nietzsche',
    years: '1844-1900',
    symbol: '/abstract-nietzsche.png',
    quote: '别这么平庸',
    intro: '用超人哲学碾压你的平庸'
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    nameEn: 'Wittgenstein',
    years: '1889-1951',
    symbol: '/abstract-wittgenstein.png',
    quote: '你在说废话',
    intro: '用逻辑揭穿你的语言混乱'
  },
  {
    id: 'kant',
    name: '康德',
    nameEn: 'Kant',
    years: '1724-1804',
    symbol: '/abstract-kant.png',
    quote: '你的理由呢?',
    intro: '用理性审判你的道德虚伪'
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    nameEn: 'Freud',
    years: '1856-1939',
    symbol: '/abstract-freud.png',
    quote: '你在逃避什么',
    intro: '用潜意识戳穿你的自我欺骗'
  }
];

export default function SelectPhilosopher() {

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // 计算每个哲学家的位置(圆形分布)
  const getPosition = (index: number, total: number) => {
    const angle = (index * 360) / total - 90; // -90度让第一个在顶部
    const radian = (angle * Math.PI) / 180;
    const radius = 35; // 35% of container
    return {
      x: 50 + radius * Math.cos(radian),
      y: 50 + radius * Math.sin(radian),
      angle: angle + 90 // 旋转角度,让符号保持正向
    };
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight">毒舌哲学家</span>
            <span className="text-sm text-gray-400 tracking-widest">THE TOXIC PHILOSOPHER</span>
          </div>
          <div className="flex gap-8 text-base">
            <a href="/" className="hover-underline">首页</a>
            <a href="#" className="hover-underline">设计理念</a>
            <a href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi，欢迎加入毒舌哲学家建议反馈群～%20" target="_blank" rel="noopener noreferrer" className="hover-underline">意见反馈 ↗</a>
            <a href="https://teko.woa.com/event/ai-agent/246" target="_blank" rel="noopener noreferrer" className="hover-underline">求点赞评论 ↗</a>
          </div>
        </div>
      </nav>

      {/* 背景几何图案 - 延续首页风格 */}
      <div className="fixed inset-0 pointer-events-none">
        {/* 网格背景 */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, black 1px, transparent 1px),
              linear-gradient(to bottom, black 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* 随机几何图案 */}
        {[...Array(25)].map((_, i) => {
          const shapes = ['square', 'circle', 'diamond'];
          const shape = shapes[i % 3];
          const size = 20 + (i % 3) * 30;
          const left = (i * 37) % 100;
          const top = (i * 53) % 100;
          
          return (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: 0.04,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${15 + i * 2}s`
              }}
            >
              {shape === 'square' && <div className="w-full h-full border-2 border-black" />}
              {shape === 'circle' && <div className="w-full h-full border-2 border-black rounded-full" />}
              {shape === 'diamond' && <div className="w-full h-full border-2 border-black rotate-45" />}
            </div>
          );
        })}
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-20 px-8">
        {/* 标题 */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            选择你的哲学导师
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 tracking-wide">
            五位思想家,五种毒舌方式,准备好被怼了吗?
          </p>
        </div>

        {/* 圆形布局容器 */}
        <div className="relative w-full max-w-5xl mx-auto aspect-square">
          {/* 中心圆 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-black flex items-center justify-center bg-white z-20">
            <span className="text-sm font-bold tracking-widest">选择</span>
          </div>

          {/* 连接线 */}
          {philosophers.map((p, i) => {
            const pos = getPosition(i, philosophers.length);
            return (
              <div
                key={`line-${p.id}`}
                className="absolute top-1/2 left-1/2 origin-left transition-all duration-500"
                style={{
                  width: '35%',
                  height: '2px',
                  backgroundColor: hoveredId === p.id ? '#000' : '#e5e5e5',
                  transform: `rotate(${pos.angle}deg)`,
                  opacity: hoveredId === null || hoveredId === p.id ? 1 : 0.2
                }}
              />
            );
          })}

          {/* 哲学家符号 */}
          {philosophers.map((p, i) => {
            const pos = getPosition(i, philosophers.length);
            const isHovered = hoveredId === p.id;
            
            return (
              <div
                key={p.id}
                className="absolute transition-all duration-700 ease-out cursor-pointer group"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: `translate(-50%, -50%) scale(${isHovered ? 1.3 : 1}) ${hoveredId && !isHovered ? 'scale(0.8)' : ''}`,
                  opacity: hoveredId && !isHovered ? 0.3 : 1,
                  filter: hoveredId && !isHovered ? 'blur(2px)' : 'none',
                  zIndex: isHovered ? 30 : 10
                }}
                onMouseEnter={() => setHoveredId(p.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => window.location.href = `/chat/${p.id}`}
              >
                {/* 符号图片 */}
                <div className="relative">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white border-2 border-black overflow-hidden transition-all duration-500 group-hover:shadow-2xl">
                    <img 
                      src={p.symbol} 
                      alt={p.name}
                      className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* 名字和年代 */}
                  <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                    <div className="text-lg font-bold">{p.name}</div>
                    <div className="text-xs text-gray-500 font-serif">{p.years}</div>
                    <div className="text-sm text-red-600 font-bold mt-1">{p.quote}</div>
                  </div>
                </div>

                {/* 悬停时显示详细信息 */}
                {isHovered && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-20 w-64 bg-white border-2 border-black p-6 shadow-2xl animate-fade-in z-40">
                    <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{p.nameEn} · {p.years}</p>
                    <p className="text-base leading-relaxed mb-4">{p.intro}</p>
                    <button className="w-full bg-black text-white py-3 px-6 hover:bg-gray-800 transition-colors font-bold tracking-wider">
                      准备被怼
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-float {
          animation: float linear infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .hover-underline {
          position: relative;
        }
        
        .hover-underline::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: black;
          transition: width 0.3s ease;
        }
        
        .hover-underline:hover::after {
          width: 100%;
        }
      `}</style>
    </div>
  );
}

