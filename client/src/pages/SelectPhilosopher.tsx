import { useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();
  const [animationStage, setAnimationStage] = useState(0);
  const [meteors, setMeteors] = useState<Array<{
    id: number;
    x: number;
    y: number;
    endX: number;
    endY: number;
    size: number;
    createdAt: number;
  }>>([]);

  useEffect(() => {
    // 阶段1: 初始状态(白色背景)
    setAnimationStage(1);
    
    // 阶段2: 开始渐变(0.1秒后)
    const timer1 = setTimeout(() => {
      setAnimationStage(2);
    }, 100);

    // 阶段3: 完全显现(1秒后)
    const timer2 = setTimeout(() => {
      setAnimationStage(3);
    }, 1000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // 流星效果 - 优化版(从斜上方到斜下方)
  useEffect(() => {
    const interval = setInterval(() => {
      const startX = Math.random() * 100;
      const startY = -10;
      const endX = startX + (Math.random() * 40 - 20);
      const endY = 110;
      
      setMeteors((prev) => [
        ...prev.filter((m) => Date.now() - m.createdAt < 3500),
        {
          id: Date.now(),
          x: startX,
          y: startY,
          endX: endX,
          endY: endY,
          size: Math.random() * 1.5 + 3,
          createdAt: Date.now(),
        },
      ]);
    }, 2000); // 每2秒一颗

    return () => clearInterval(interval);
  }, []);

  // 根据动画阶段计算背景色
  const getBackgroundColor = () => {
    if (animationStage === 1) return 'rgb(255, 255, 255)'; // 白色
    if (animationStage === 2) return 'rgb(0, 0, 0)'; // 开始渐变到黑色
    return 'rgb(0, 0, 0)'; // 纯黑
  };

  // 生成星星 - 三层大小 + 闪烁分类
  const stars = Array.from({ length: 200 }, (_, i) => {
    const rand = Math.random();
    let size;
    if (rand < 0.7) {
      // 70% 小星星 (2-3px)
      size = Math.random() * 1 + 2;
    } else if (rand < 0.95) {
      // 25% 中星星 (3-4px)
      size = Math.random() * 1 + 3;
    } else {
      // 5% 大星星 (5-6px)
      size = Math.random() * 1 + 5;
    }
    
    // 闪烁分类: 60%稳定, 30%缓慢闪烁, 10%快速闪烁
    const twinkleRand = Math.random();
    let twinkleType;
    if (twinkleRand < 0.6) {
      twinkleType = 'none'; // 60% 不闪烁
    } else if (twinkleRand < 0.9) {
      twinkleType = 'slow'; // 30% 缓慢闪烁
    } else {
      twinkleType = 'fast'; // 10% 快速闪烁
    }
    
    return {
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size,
      opacity: Math.random() * 0.5 + 0.5,
      twinkleType,
      duration: twinkleType === 'slow' ? Math.random() * 3 + 5 : Math.random() * 1 + 2, // 慢:5-8秒, 快:2-3秒
      delay: Math.random() * 10, // 0-10秒随机延迟
    };
  });

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: getBackgroundColor() }}
    >
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
        <div className="px-8 py-5 flex items-center justify-between">
          {/* 左侧品牌名 */}
          <button
            onClick={() => setLocation("/")}
            className="flex flex-col gap-0.5 hover:opacity-70 transition-opacity"
          >
            <div className="text-lg font-bold tracking-wide text-white">毒舌哲学家</div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-gray-400">THE TOXIC PHILOSOPHER</div>
          </button>

          {/* 右侧导航链接 */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setLocation("/")}
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              首页
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </button>
            <a
              href="#concept"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              设计理念
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://nops.woa.com/pigeon/v1/tools/add_chat?chatId=ww235627801068712&msgContent=hi%EF%BC%8C%E6%AC%A2%E8%BF%8E%E5%8A%A0%E5%85%A5%E2%80%9C%E6%AF%92%E8%88%8C%E5%93%B2%E5%AD%A6%E5%AE%B6%E2%80%9D%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%E7%BE%A4%EF%BD%9E%20" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              意见反馈 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="https://km.woa.com/group/46663/articles/show/604677" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative text-base text-white/80 hover:text-white transition-colors group"
            >
              求点赞评论 ↗
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* 星空背景 */}
      <div className="fixed inset-0 pointer-events-none">
        {/* 星星 */}
        {animationStage >= 2 && stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: 'white',
              boxShadow: star.size > 4 ? `0 0 ${star.size * 2}px rgba(255,255,255,0.8)` : 'none',
              opacity: star.opacity,
              animation: star.twinkleType !== 'none' ? `twinkle ${star.duration}s ease-in-out infinite` : 'none',
              animationDelay: `${star.delay}s`,
              willChange: star.twinkleType !== 'none' ? 'opacity' : 'auto',
            }}
          />
        ))}

        {/* 流星 */}
        {animationStage >= 3 && meteors.map((meteor) => {
          const angle = Math.atan2(meteor.endY - meteor.y, meteor.endX - meteor.x) * 180 / Math.PI;
          return (
            <div
              key={meteor.id}
              className="absolute"
              style={{
                left: `${meteor.x}%`,
                top: `${meteor.y}%`,
                animation: `meteorMove-${meteor.id} 3.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
              }}
            >
              {/* 流星核心 */}
              <div
                className="absolute rounded-full"
                style={{
                  width: `${meteor.size}px`,
                  height: `${meteor.size}px`,
                  background: 'white',
                  boxShadow: `0 0 ${meteor.size * 3}px ${meteor.size * 2}px rgba(255,255,255,0.8),
                             0 0 ${meteor.size * 5}px ${meteor.size * 3}px rgba(255,255,255,0.4)`,
                }}
              />
              {/* 流星尾迹 */}
              <div
                className="absolute"
                style={{
                  width: '150px',
                  height: '2px',
                  background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%)',
                  transformOrigin: 'left center',
                  left: '0',
                  top: '50%',
                  filter: 'blur(1px)',
                  transform: `rotate(${angle}deg)`,
                }}
              />
              <style>{`
                @keyframes meteorMove-${meteor.id} {
                  0% {
                    left: ${meteor.x}%;
                    top: ${meteor.y}%;
                    opacity: 1;
                  }
                  100% {
                    left: ${meteor.endX}%;
                    top: ${meteor.endY}%;
                    opacity: 0;
                  }
                }
              `}</style>
            </div>
          );
        })}

        {/* 流动的白色曲线装饰 */}
        {animationStage >= 2 && (
          <>
            <div
              className="absolute"
              style={{
                top: '20%',
                left: '10%',
                width: '300px',
                height: '300px',
                border: '1px solid rgba(255,255,255,0.03)',
                borderRadius: '50%',
                animation: 'float 20s ease-in-out infinite',
              }}
            />
            <div
              className="absolute"
              style={{
                top: '60%',
                right: '15%',
                width: '200px',
                height: '200px',
                border: '1px solid rgba(255,255,255,0.02)',
                borderRadius: '50%',
                animation: 'float 25s ease-in-out infinite reverse',
              }}
            />
          </>
        )}
      </div>

      {/* 主要内容 */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pt-24 pb-16 relative z-10">
        {/* 标题 */}
        <div 
          className="text-center mb-12 transition-opacity duration-1000"
          style={{ 
            opacity: animationStage >= 3 ? 1 : 0,
            transitionDelay: '0.3s'
          }}
        >
          <h1 className="text-6xl font-bold mb-4 text-white">
            选择你的哲学导师
          </h1>
          <p className="text-xl text-gray-400">
            五位思想之光,在宇宙中等待
          </p>
        </div>

        {/* 星球区域(已清空) */}
        <div 
          className="flex-1 flex items-center justify-center transition-opacity duration-1000"
          style={{ 
            opacity: animationStage >= 3 ? 1 : 0,
            transitionDelay: '0.6s'
          }}
        >
          <p className="text-gray-500 text-lg">
            星球已清空,等待新的设计...
          </p>
        </div>
      </main>

      {/* 底部信息 */}
      <footer 
        className="py-6 text-center text-sm text-gray-600 relative z-10 transition-opacity duration-1000"
        style={{ 
          opacity: animationStage >= 3 ? 1 : 0,
          transitionDelay: '0.9s'
        }}
      >
        Made by CSIG 云产品一部 Elisedai · Powered by GPT-4o
      </footer>

      {/* CSS动画 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}

