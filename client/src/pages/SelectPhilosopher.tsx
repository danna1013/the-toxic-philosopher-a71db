import { useState, useEffect, useRef } from 'react';

const philosophers = [
  {
    id: 'socrates',
    name: '苏格拉底',
    fullName: 'Socrates',
    initial: '苏',
    years: '前470-前399',
    warning: '你真的懂吗?',
    description: '用反问法拆穿你的自以为是',
    quote: '"未经审视的人生不值得过"',
    color: '#60A5FA', // 蓝色
    position: { top: '45%', left: '20%' }
  },
  {
    id: 'nietzsche',
    name: '尼采',
    fullName: 'Friedrich Nietzsche',
    initial: '尼',
    years: '1844-1900',
    warning: '别这么平庸',
    description: '用超人哲学碾压你的平庸',
    quote: '"上帝已死"',
    color: '#F87171', // 红色
    position: { top: '25%', right: '25%' }
  },
  {
    id: 'wittgenstein',
    name: '维特根斯坦',
    fullName: 'Ludwig Wittgenstein',
    initial: '维',
    years: '1889-1951',
    warning: '你在说废话',
    description: '用语言哲学揭露你的逻辑混乱',
    quote: '"凡能够说的,都能够说清楚"',
    color: '#34D399', // 青绿色
    position: { top: '55%', left: '50%' }
  },
  {
    id: 'kant',
    name: '康德',
    fullName: 'Immanuel Kant',
    initial: '康',
    years: '1724-1804',
    warning: '你的理由呢?',
    description: '用理性批判质疑你的每个论断',
    quote: '"有两样东西,越思考越敬畏"',
    color: '#FBBF24', // 橙色
    position: { top: '65%', right: '20%' }
  },
  {
    id: 'freud',
    name: '弗洛伊德',
    fullName: 'Sigmund Freud',
    initial: '弗',
    years: '1856-1939',
    warning: '你在逃避什么',
    description: '用精神分析挖出你的潜意识',
    quote: '"梦是通往潜意识的捷径"',
    color: '#A78BFA', // 紫色
    position: { top: '70%', left: '15%' }
  }
];

// 生成星星(分层)
function generateStars(count: number, layer: 'far' | 'mid' | 'near') {
  const sizeRange = layer === 'far' ? [0.5, 1] : layer === 'mid' ? [1, 2] : [2, 3];
  const opacityRange = layer === 'far' ? [0.2, 0.4] : layer === 'mid' ? [0.4, 0.6] : [0.6, 0.8];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0],
    opacity: Math.random() * (opacityRange[1] - opacityRange[0]) + opacityRange[0],
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${Math.random() * 2 + 2}s`,
    layer
  }));
}

// 生成星云
function generateNebulas(count: number) {
  const colors = ['#60A5FA40', '#F8717140', '#34D39940', '#FBBF2440', '#A78BFA40'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 300 + 200,
    color: colors[i % colors.length],
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${Math.random() * 20 + 20}s`
  }));
}

// 生成轨道粒子
function generateOrbitParticles(count: number, color: string) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: (360 / count) * i,
    size: Math.random() * 2 + 1,
    distance: Math.random() * 20 + 80, // 距离中心的百分比
    opacity: Math.random() * 0.6 + 0.4,
    animationDelay: `${(i / count) * 3}s`
  }));
}

interface Meteor {
  id: number;
  top: number;
  left: number;
  angle: number;
  duration: number;
  delay: number;
  brightness: number;
}

export default function SelectPhilosopher() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [farStars] = useState(generateStars(200, 'far'));
  const [midStars] = useState(generateStars(80, 'mid'));
  const [nearStars] = useState(generateStars(20, 'near'));
  const [nebulas] = useState(generateNebulas(8));
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [energyBurst, setEnergyBurst] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // 跟踪鼠标位置(视差效果)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // 视差效果
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const offsetX = (e.clientX - centerX) / centerX;
        const offsetY = (e.clientY - centerY) / centerY;
        
        containerRef.current.style.setProperty('--mouse-x', `${offsetX * 20}px`);
        containerRef.current.style.setProperty('--mouse-y', `${offsetY * 20}px`);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 定期生成流星
  useEffect(() => {
    const interval = setInterval(() => {
      const newMeteor: Meteor = {
        id: Date.now(),
        top: Math.random() * 60,
        left: Math.random() * 100,
        angle: Math.random() * 20 + 35,
        duration: Math.random() * 1.5 + 1,
        delay: 0,
        brightness: Math.random() * 0.5 + 0.5
      };
      setMeteors(prev => [...prev.slice(-15), newMeteor]);
    }, 600); // 每0.6秒一颗

    return () => clearInterval(interval);
  }, []);

  // 能量爆发效果
  useEffect(() => {
    if (energyBurst) {
      const timer = setTimeout(() => setEnergyBurst(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [energyBurst]);

  const handleMouseEnter = (id: string) => {
    setHoveredId(id);
    setEnergyBurst(id);
  };

  const handleClick = (id: string) => {
    window.location.href = `/chat/${id}`;
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded flex items-center justify-center text-xs font-bold">
              毒
            </div>
            <div>
              <div className="font-bold text-sm">毒舌哲学家</div>
              <div className="text-[10px] text-gray-400 tracking-widest">THE TOXIC PHILOSOPHER</div>
            </div>
          </a>
          <div className="flex items-center gap-6">
            <a href="/" className="text-sm hover:text-blue-400 transition-colors">首页</a>
            <a href="/about" className="text-sm hover:text-blue-400 transition-colors">设计理念</a>
            <a href="https://help.manus.im" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-400 transition-colors">
              意见反馈 ↗
            </a>
            <a href="https://help.manus.im" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-400 transition-colors">
              求点赞评论 ↗
            </a>
          </div>
        </div>
      </nav>

      {/* 宇宙背景层 - 多层深度 */}
      <div className="fixed inset-0 z-0">
        {/* 深空渐变背景 */}
        <div className="absolute inset-0 bg-gradient-radial from-gray-900/50 via-black to-black"></div>
        
        {/* 远景星云(几乎静止) */}
        {nebulas.map(nebula => (
          <div
            key={`nebula-${nebula.id}`}
            className="absolute rounded-full blur-3xl animate-nebula-drift opacity-30"
            style={{
              top: nebula.top,
              left: nebula.left,
              width: `${nebula.size}px`,
              height: `${nebula.size}px`,
              background: `radial-gradient(circle, ${nebula.color} 0%, transparent 70%)`,
              animationDelay: nebula.animationDelay,
              animationDuration: nebula.animationDuration,
              transform: 'translate(calc(var(--mouse-x, 0px) * 0.1), calc(var(--mouse-y, 0px) * 0.1))'
            }}
          />
        ))}

        {/* 远景星星(慢速视差) */}
        <div className="absolute inset-0" style={{ transform: 'translate(calc(var(--mouse-x, 0px) * 0.2), calc(var(--mouse-y, 0px) * 0.2))' }}>
          {farStars.map(star => (
            <div
              key={`far-star-${star.id}`}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
                boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,${star.opacity})`
              }}
            />
          ))}
        </div>

        {/* 中景星星(中速视差) */}
        <div className="absolute inset-0" style={{ transform: 'translate(calc(var(--mouse-x, 0px) * 0.4), calc(var(--mouse-y, 0px) * 0.4))' }}>
          {midStars.map(star => (
            <div
              key={`mid-star-${star.id}`}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
                boxShadow: `0 0 ${star.size * 3}px rgba(255,255,255,${star.opacity})`
              }}
            />
          ))}
        </div>

        {/* 近景星星(快速视差) */}
        <div className="absolute inset-0" style={{ transform: 'translate(calc(var(--mouse-x, 0px) * 0.8), calc(var(--mouse-y, 0px) * 0.8))' }}>
          {nearStars.map(star => (
            <div
              key={`near-star-${star.id}`}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
                boxShadow: `0 0 ${star.size * 4}px rgba(255,255,255,${star.opacity})`,
                filter: 'blur(0.5px)'
              }}
            />
          ))}
        </div>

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
              animationDelay: `${meteor.delay}s`,
              opacity: meteor.brightness
            }}
          >
            <div className="relative">
              <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_30px_6px_rgba(255,255,255,1)] animate-meteor-glow">
                <div 
                  className="absolute top-0 left-0 h-3 bg-gradient-to-r from-white via-cyan-200 via-blue-300 via-purple-200 to-transparent"
                  style={{ width: '180px', opacity: 0.95 }}
                ></div>
                <div 
                  className="absolute top-0.5 left-0 h-2 bg-gradient-to-r from-cyan-300 via-blue-400 via-purple-300 to-transparent blur-sm"
                  style={{ width: '120px', opacity: 0.7 }}
                ></div>
                <div 
                  className="absolute top-1 left-0 h-1 bg-gradient-to-r from-white via-pink-200 to-transparent blur-[2px]"
                  style={{ width: '90px', opacity: 0.5 }}
                ></div>
              </div>
            </div>
          </div>
        ))}
        
        {/* 鼠标跟随光效 */}
        <div 
          className="fixed w-16 h-16 rounded-full pointer-events-none z-50 mix-blend-screen transition-opacity duration-300"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(100,200,255,0.3) 50%, transparent 100%)',
            filter: 'blur(15px)',
            opacity: hoveredId ? 1 : 0.5
          }}
        />
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 pt-32 pb-16 px-8">
        {/* 标题 */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white animate-shimmer-text">
            选择你的哲学导师
          </h1>
          <p className="text-xl text-gray-400 flex items-center justify-center gap-2">
            <span className="inline-block w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            五位思想之光,在宇宙中等待
            <span className="inline-block w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></span>
          </p>
        </div>

        {/* 哲学家星球 */}
        <div className="relative w-full max-w-6xl mx-auto" style={{ minHeight: '600px' }}>
          {philosophers.map((phil) => {
            const isHovered = hoveredId === phil.id;
            const isBursting = energyBurst === phil.id;
            const orbitParticles = generateOrbitParticles(24, phil.color);
            
            return (
              <div
                key={phil.id}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  ...phil.position,
                  transform: isHovered ? 'translate(-50%, -50%) scale(1.05)' : 'translate(-50%, -50%)',
                  zIndex: isHovered ? 30 : 10,
                  filter: hoveredId && !isHovered ? 'brightness(0.3) blur(3px)' : 'none'
                }}
                onMouseEnter={() => handleMouseEnter(phil.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleClick(phil.id)}
              >
                <div className="relative">
                  {/* 能量爆发效果 */}
                  {isBursting && (
                    <>
                      <div 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full animate-energy-burst"
                        style={{
                          width: '400px',
                          height: '400px',
                          background: `radial-gradient(circle, ${phil.color}40 0%, transparent 70%)`,
                          pointerEvents: 'none'
                        }}
                      />
                      {/* 能量波纹 */}
                      {[0, 1, 2].map(i => (
                        <div
                          key={`wave-${i}`}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 animate-energy-wave"
                          style={{
                            width: '200px',
                            height: '200px',
                            borderColor: phil.color,
                            animationDelay: `${i * 0.2}s`,
                            pointerEvents: 'none'
                          }}
                        />
                      ))}
                    </>
                  )}

                  {/* 星球主体 */}
                  <div 
                    className="relative transition-all duration-700"
                    style={{
                      width: isHovered ? '300px' : '150px',
                      height: isHovered ? '300px' : '150px'
                    }}
                  >
                    {/* 轨道粒子环 */}
                    {isHovered && orbitParticles.map(particle => (
                      <div
                        key={`orbit-particle-${particle.id}`}
                        className="absolute top-1/2 left-1/2 animate-orbit-particle"
                        style={{
                          width: `${particle.size}px`,
                          height: `${particle.size}px`,
                          transform: `rotate(${particle.angle}deg) translateX(${particle.distance}%) translateY(-50%)`,
                          transformOrigin: '0 50%',
                          animationDelay: particle.animationDelay
                        }}
                      >
                        <div 
                          className="w-full h-full rounded-full"
                          style={{
                            background: phil.color,
                            opacity: particle.opacity,
                            boxShadow: `0 0 8px ${phil.color}`
                          }}
                        />
                      </div>
                    ))}

                    {/* 外层大气光晕 */}
                    <div 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full animate-atmosphere-glow"
                      style={{
                        width: isHovered ? '340px' : '180px',
                        height: isHovered ? '340px' : '180px',
                        background: `radial-gradient(circle, transparent 60%, ${phil.color}30 75%, ${phil.color}60 85%, transparent 100%)`,
                        transition: 'all 0.7s ease-in-out',
                        filter: 'blur(8px)'
                      }}
                    />

                    {/* 星球本体 */}
                    <div 
                      className="relative w-full h-full rounded-full overflow-hidden transition-all duration-700"
                      style={{
                        background: `
                          radial-gradient(circle at 35% 35%, ${phil.color}FF 0%, ${phil.color}DD 25%, ${phil.color}88 50%, ${phil.color}44 75%, ${phil.color}22 100%),
                          linear-gradient(120deg, transparent 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.9) 100%)
                        `,
                        boxShadow: `
                          0 0 80px ${phil.color}BB,
                          0 0 150px ${phil.color}77,
                          inset -30px -30px 80px rgba(0,0,0,0.7),
                          inset 30px 30px 80px ${phil.color}50
                        `,
                        border: `3px solid ${phil.color}`,
                        animation: 'planet-rotate 60s linear infinite'
                      }}
                    >
                      {/* 复杂星球表面纹理 */}
                      <div className="absolute inset-0">
                        {/* 地形纹理 */}
                        <div 
                          className="absolute inset-0 opacity-25"
                          style={{
                            background: `
                              repeating-linear-gradient(
                                45deg,
                                transparent,
                                transparent 6px,
                                ${phil.color}30 6px,
                                ${phil.color}30 12px
                              ),
                              repeating-linear-gradient(
                                -45deg,
                                transparent,
                                transparent 8px,
                                ${phil.color}20 8px,
                                ${phil.color}20 16px
                              )
                            `
                          }}
                        />
                        {/* 陨石坑 */}
                        {[...Array(12)].map((_, i) => (
                          <div
                            key={`crater-${i}`}
                            className="absolute rounded-full"
                            style={{
                              width: `${Math.random() * 40 + 15}px`,
                              height: `${Math.random() * 40 + 15}px`,
                              top: `${Math.random() * 80 + 10}%`,
                              left: `${Math.random() * 80 + 10}%`,
                              background: `radial-gradient(circle, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, transparent 70%)`,
                              boxShadow: `inset 3px 3px 8px rgba(0,0,0,0.7)`
                            }}
                          />
                        ))}
                        {/* 云层/大气效果 */}
                        <div 
                          className="absolute inset-0 opacity-15 animate-cloud-drift"
                          style={{
                            background: `
                              radial-gradient(ellipse at 25% 30%, ${phil.color}80 0%, transparent 45%),
                              radial-gradient(ellipse at 75% 65%, ${phil.color}60 0%, transparent 50%),
                              radial-gradient(ellipse at 50% 50%, ${phil.color}40 0%, transparent 55%)
                            `
                          }}
                        />
                      </div>
                      
                      {/* 强烈高光 */}
                      <div 
                        className="absolute top-[18%] left-[25%] w-[45%] h-[45%] rounded-full opacity-70 blur-3xl animate-shimmer"
                        style={{
                          background: `radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 40%, transparent 70%)`
                        }}
                      />

                      {/* 昼夜分界线 */}
                      <div 
                        className="absolute inset-0 opacity-40"
                        style={{
                          background: `linear-gradient(135deg, transparent 0%, transparent 45%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.9) 100%)`
                        }}
                      />

                      {/* 肖像或首字 */}
                      {isHovered ? (
                        <div className="absolute inset-0 flex items-center justify-center animate-hologram-appear">
                          <img 
                            src={`/portrait-minimal-${phil.id}.png`}
                            alt={phil.name}
                            className="w-[80%] h-[80%] object-contain opacity-90 mix-blend-multiply"
                            style={{
                              filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.5))'
                            }}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span 
                            className="text-7xl font-bold animate-text-glow"
                            style={{ 
                              color: 'white',
                              textShadow: `
                                0 0 30px ${phil.color}FF,
                                0 0 60px ${phil.color}AA,
                                0 0 90px ${phil.color}66
                              `
                            }}
                          >
                            {phil.initial}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 未悬停时显示全名 */}
                  {!isHovered && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-10 text-center whitespace-nowrap animate-fade-in">
                      <div 
                        className="text-2xl font-bold mb-2"
                        style={{ 
                          color: 'white',
                          textShadow: `0 0 25px ${phil.color}BB, 0 0 50px ${phil.color}77`
                        }}
                      >
                        {phil.name}
                      </div>
                      <div className="text-sm text-gray-300 mb-3 tracking-wider">
                        {phil.fullName}
                      </div>
                      <div 
                        className="inline-block px-4 py-2 rounded-full text-xs font-bold backdrop-blur-sm"
                        style={{
                          background: `linear-gradient(135deg, ${phil.color}50 0%, ${phil.color}30 100%)`,
                          border: `2px solid ${phil.color}AA`,
                          color: 'white',
                          boxShadow: `0 0 25px ${phil.color}80, inset 0 0 20px ${phil.color}30`
                        }}
                      >
                        ⚠️ {phil.warning}
                      </div>
                    </div>
                  )}

                  {/* 悬停全息信息面板 */}
                  {isHovered && (
                    <div 
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-20 w-[450px] backdrop-blur-2xl border-2 p-12 shadow-2xl animate-hologram-slide rounded-3xl overflow-hidden"
                      style={{
                        background: `
                          linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(20,20,20,0.95) 50%, rgba(0,0,0,0.95) 100%),
                          radial-gradient(circle at 50% 0%, ${phil.color}20 0%, transparent 50%)
                        `,
                        borderColor: phil.color,
                        boxShadow: `
                          0 0 80px ${phil.color}AA,
                          0 40px 100px rgba(0,0,0,0.8),
                          inset 0 0 100px ${phil.color}15,
                          inset 0 2px 0 ${phil.color}60
                        `
                      }}
                    >
                      {/* 全息扫描线 */}
                      <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div 
                          className="absolute w-full h-1 animate-scan-line"
                          style={{
                            background: `linear-gradient(to bottom, transparent, ${phil.color}80, transparent)`,
                            boxShadow: `0 0 20px ${phil.color}`
                          }}
                        />
                      </div>

                      {/* 装饰粒子 */}
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={`panel-particle-${i}`}
                          className="absolute w-1 h-1 rounded-full animate-data-flow"
                          style={{
                            background: phil.color,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: 0.4,
                            animationDelay: `${i * 0.2}s`,
                            animationDuration: `${Math.random() * 3 + 2}s`
                          }}
                        />
                      ))}

                      {/* 内容 */}
                      <div className="relative z-10">
                        {/* 顶部装饰线 */}
                        <div className="flex items-center gap-2 mb-6">
                          <div className="flex gap-1">
                            {[0, 1, 2].map(i => (
                              <div 
                                key={i}
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{
                                  background: phil.color,
                                  animationDelay: `${i * 0.3}s`
                                }}
                              />
                            ))}
                          </div>
                          <div 
                            className="flex-1 h-px"
                            style={{
                              background: `linear-gradient(to right, ${phil.color}80, transparent)`
                            }}
                          />
                        </div>

                        {/* 中文名 */}
                        <h3 
                          className="text-5xl font-bold mb-3 animate-text-glitch"
                          style={{ 
                            color: phil.color,
                            textShadow: `0 0 40px ${phil.color}DD, 0 0 80px ${phil.color}88`
                          }}
                        >
                          {phil.name}
                        </h3>
                        {/* 英文全名 */}
                        <p className="text-xl text-gray-200 mb-2 tracking-wide font-light">{phil.fullName}</p>
                        {/* 年代 */}
                        <p className="text-sm text-gray-500 mb-8 font-mono">{phil.years}</p>
                        
                        {/* 警告标签 */}
                        <div 
                          className="inline-block px-6 py-3 rounded-xl mb-8 font-bold text-base backdrop-blur-sm animate-pulse-glow"
                          style={{
                            background: `linear-gradient(135deg, ${phil.color}40 0%, ${phil.color}20 100%)`,
                            border: `2px solid ${phil.color}DD`,
                            color: 'white',
                            boxShadow: `0 0 40px ${phil.color}80, inset 0 0 30px ${phil.color}20`
                          }}
                        >
                          ⚠️ 毒舌预警: {phil.warning}
                        </div>

                        {/* 数据流分隔线 */}
                        <div className="relative h-px mb-8">
                          <div 
                            className="absolute inset-0 animate-data-stream"
                            style={{
                              background: `linear-gradient(to right, transparent, ${phil.color}AA, transparent)`
                            }}
                          />
                        </div>

                        {/* 描述 */}
                        <p className="text-gray-200 mb-8 leading-relaxed text-base">
                          {phil.description}
                        </p>

                        {/* 名言 */}
                        <blockquote 
                          className="border-l-4 pl-6 py-4 mb-10 italic text-gray-300 text-sm leading-relaxed backdrop-blur-sm rounded-r-lg"
                          style={{ 
                            borderColor: phil.color,
                            background: `linear-gradient(to right, ${phil.color}15, transparent)`
                          }}
                        >
                          {phil.quote}
                        </blockquote>

                        {/* 按钮 */}
                        <button 
                          className="relative w-full text-white py-6 px-10 transition-all duration-300 font-bold text-xl rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 overflow-hidden group"
                          style={{
                            background: `linear-gradient(135deg, ${phil.color}DD 0%, ${phil.color}AA 100%)`,
                            boxShadow: `0 0 40px ${phil.color}BB, 0 15px 50px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.3)`
                          }}
                        >
                          {/* 按钮光效扫描 */}
                          <div 
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                          />
                          {/* 按钮边框光效 */}
                          <div 
                            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{
                              boxShadow: `inset 0 0 30px ${phil.color}FF`
                            }}
                          />
                          <span className="relative z-10 flex items-center justify-center gap-3">
                            <span>准备被怼</span>
                            <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300">→</span>
                          </span>
                        </button>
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
            <span className="inline-block w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse"></span>
            悬停星球查看详情 · 点击开始对话
            <span className="inline-block w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        
        @keyframes meteor {
          0% {
            transform: translateX(0) translateY(0) rotate(var(--angle, 45deg));
            opacity: 1;
          }
          100% {
            transform: translateX(350px) translateY(350px) rotate(var(--angle, 45deg));
            opacity: 0;
          }
        }
        
        @keyframes nebula-drift {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% { 
            transform: translate(60px, -40px) scale(1.15);
            opacity: 0.5;
          }
        }
        
        @keyframes meteor-glow {
          0%, 100% { 
            box-shadow: 0 0 30px 6px rgba(255,255,255,1);
          }
          50% { 
            box-shadow: 0 0 45px 10px rgba(255,255,255,1);
          }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.7; transform: translate(0, 0) scale(1); }
          50% { opacity: 1; transform: translate(15px, 15px) scale(1.1); }
        }
        
        @keyframes shimmer-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes cloud-drift {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          50% { transform: translateX(30px) rotate(5deg); }
        }
        
        @keyframes planet-rotate {
          0% { filter: brightness(1) hue-rotate(0deg); }
          50% { filter: brightness(1.1) hue-rotate(5deg); }
          100% { filter: brightness(1) hue-rotate(0deg); }
        }
        
        @keyframes atmosphere-glow {
          0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.05); }
        }
        
        @keyframes orbit-particle {
          0% { transform: rotate(0deg) translateX(100%) translateY(-50%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: rotate(360deg) translateX(100%) translateY(-50%); opacity: 0; }
        }
        
        @keyframes energy-burst {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
        
        @keyframes energy-wave {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }
        
        @keyframes hologram-appear {
          0% { opacity: 0; transform: scale(0.8) rotateY(90deg); filter: blur(10px); }
          100% { opacity: 1; transform: scale(1) rotateY(0deg); filter: blur(0); }
        }
        
        @keyframes hologram-slide {
          0% { opacity: 0; transform: translate(-50%, 40px); filter: blur(10px); }
          100% { opacity: 1; transform: translate(-50%, 0); filter: blur(0); }
        }
        
        @keyframes scan-line {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        
        @keyframes data-flow {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-100px) translateX(50px); opacity: 0; }
        }
        
        @keyframes data-stream {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        
        @keyframes text-glow {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 1; }
        }
        
        @keyframes text-glitch {
          0%, 90%, 100% { transform: translateX(0); }
          92% { transform: translateX(-2px); }
          94% { transform: translateX(2px); }
          96% { transform: translateX(-1px); }
          98% { transform: translateX(1px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px var(--glow-color, #60A5FA)80, inset 0 0 30px var(--glow-color, #60A5FA)20; }
          50% { box-shadow: 0 0 60px var(--glow-color, #60A5FA)AA, inset 0 0 40px var(--glow-color, #60A5FA)30; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-twinkle {
          animation: twinkle ease-in-out infinite;
        }
        
        .animate-meteor {
          animation: meteor linear forwards;
        }
        
        .animate-nebula-drift {
          animation: nebula-drift ease-in-out infinite;
        }
        
        .animate-meteor-glow {
          animation: meteor-glow 1.2s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 4s ease-in-out infinite;
        }
        
        .animate-shimmer-text {
          background-size: 200% 200%;
          animation: shimmer-text 6s ease-in-out infinite;
        }
        
        .animate-cloud-drift {
          animation: cloud-drift 40s ease-in-out infinite;
        }
        
        .animate-atmosphere-glow {
          animation: atmosphere-glow 5s ease-in-out infinite;
        }
        
        .animate-orbit-particle {
          animation: orbit-particle 4s linear infinite;
        }
        
        .animate-energy-burst {
          animation: energy-burst 0.8s ease-out forwards;
        }
        
        .animate-energy-wave {
          animation: energy-wave 1.5s ease-out forwards;
        }
        
        .animate-hologram-appear {
          animation: hologram-appear 0.6s ease-out forwards;
        }
        
        .animate-hologram-slide {
          animation: hologram-slide 0.6s ease-out forwards;
        }
        
        .animate-scan-line {
          animation: scan-line 3s linear infinite;
        }
        
        .animate-data-flow {
          animation: data-flow ease-out infinite;
        }
        
        .animate-data-stream {
          animation: data-stream 2s linear infinite;
        }
        
        .animate-text-glow {
          animation: text-glow 3s ease-in-out infinite;
        }
        
        .animate-text-glitch {
          animation: text-glitch 5s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

