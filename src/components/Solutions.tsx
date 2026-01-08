export default function Solutions() {
  const solutions = [
    {
      icon: "🚁",
      title: "智能无人机系统",
      description: "自主研发的多旋翼及固定翼无人机，配备先进的飞控系统和AI算法",
      href: "/solutions/drones",
    },
    {
      icon: "📦",
      title: "航空物流方案",
      description: "端到端的无人机配送解决方案，覆盖城市末端配送到偏远地区物流",
      href: "/solutions/logistics",
    },
    {
      icon: "📡",
      title: "智能巡检系统",
      description: "电力线路、石油管道、光伏电站等基础设施的自动化巡检方案",
      href: "/solutions/monitoring",
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            解决方案
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            为各行业提供定制化的智能航空解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <article
              key={index}
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#00d4ff]/20 relative overflow-hidden group"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>

              <div className="text-5xl mb-5">{solution.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {solution.title}
              </h3>
              <p className="text-gray-600 mb-5 leading-relaxed">
                {solution.description}
              </p>
              <a
                href={solution.href || "#"}
                className="inline-flex items-center text-[#0a2540] font-medium hover:text-[#00d4ff] transition-colors group/link"
              >
                了解详情
                <span className="ml-1.5 transition-transform group-hover/link:translate-x-1">
                  →
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
