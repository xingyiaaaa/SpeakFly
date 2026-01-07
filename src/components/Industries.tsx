export default function Industries() {
  const industries = [
    {
      icon: "🌾",
      title: "农业植保",
      description: "精准喷洒、作物监测、产量预估，提升农业生产效率",
      gradient: "from-green-800 to-green-600",
    },
    {
      icon: "⚡",
      title: "电力巡检",
      description: "输电线路自动巡检，故障检测，大幅降低人工成本和风险",
      gradient: "from-blue-900 to-blue-700",
    },
    {
      icon: "🚨",
      title: "应急救援",
      description: "灾害搜救、物资投送、态势感知，提升应急响应能力",
      gradient: "from-red-900 to-red-600",
    },
    {
      icon: "🏗",
      title: "测绘建筑",
      description: "三维建模、地形测绘、工程监理，为建设项目保驾护航",
      gradient: "from-amber-800 to-orange-600",
    },
  ];

  return (
    <section id="industries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            行业应用
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            覆盖多个垂直领域的专业航空服务
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <article
              key={index}
              className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group"
            >
              <div
                className={`w-full md:w-52 h-40 md:h-auto bg-gradient-to-br ${industry.gradient} flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}
              >
                <span className="text-6xl">{industry.icon}</span>
              </div>
              <div className="flex-1 p-8 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {industry.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
