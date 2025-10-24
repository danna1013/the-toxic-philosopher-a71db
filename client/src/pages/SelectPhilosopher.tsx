import { useLocation } from "wouter";

const philosophers = [
  {
    id: "socrates",
    name: "苏格拉底",
    nameEn: "Socrates",
    tagline: "无知即智慧",
    description: "用提问摧毁你的自信",
  },
  {
    id: "nietzsche",
    name: "尼采",
    nameEn: "Nietzsche",
    tagline: "上帝已死",
    description: "用真理击碎你的幻想",
  },
  {
    id: "wittgenstein",
    name: "维特根斯坦",
    nameEn: "Wittgenstein",
    tagline: "凡不可说的,应当沉默",
    description: "用逻辑解构你的废话",
  },
  {
    id: "kant",
    name: "康德",
    nameEn: "Kant",
    tagline: "人为自然立法",
    description: "用理性审判你的行为",
  },
  {
    id: "freud",
    name: "弗洛伊德",
    nameEn: "Freud",
    tagline: "潜意识支配一切",
    description: "用本能揭穿你的伪装",
  },
];

export default function SelectPhilosopher() {
  const [, setLocation] = useLocation();

  const handleSelect = (philosopherId: string) => {
    setLocation(`/chat/${philosopherId}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 md:p-8">
      {/* 标题 */}
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-black">
          选择你的哲学导师
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          准备好接受思想的洗礼了吗?
        </p>
      </div>

      {/* 哲学家网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {philosophers.map((philosopher, index) => (
          <div
            key={philosopher.id}
            className="group cursor-pointer border-2 border-black p-8 hover:bg-black hover:text-white transition-all duration-300 relative overflow-hidden"
            onClick={() => handleSelect(philosopher.id)}
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {/* 装饰性几何图形 */}
            <div className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <polygon
                  points="50,10 90,90 10,90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* 内容 */}
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-2">{philosopher.name}</h2>
              <p className="text-sm opacity-60 mb-4">{philosopher.nameEn}</p>
              <div className="border-t border-current my-4 opacity-30"></div>
              <p className="text-lg font-medium mb-2 italic">
                "{philosopher.tagline}"
              </p>
              <p className="text-sm opacity-80">{philosopher.description}</p>
            </div>

            {/* 悬停箭头 */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* 返回按钮 */}
      <button
        onClick={() => setLocation("/")}
        className="mt-12 px-6 py-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
      >
        返回首页
      </button>
    </div>
  );
}

