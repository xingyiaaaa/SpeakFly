"use client";

import { Sprout, Zap, AlertCircle, Building2 } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: Sprout,
      title: "农业植保",
      description: "精准喷洒、作物监测、产量预估，提升农业生产效率",
      gradient: "from-green-500 to-emerald-400",
      bgColor: "bg-green-50",
      stats: "覆盖面积 100万+ 亩"
    },
    {
      icon: Zap,
      title: "电力巡检",
      description: "输电线路自动巡检，故障检测，大幅降低人工成本和风险",
      gradient: "from-blue-500 to-cyan-400",
      bgColor: "bg-blue-50",
      stats: "巡检线路 5000+ 公里"
    },
    {
      icon: AlertCircle,
      title: "应急救援",
      description: "灾害搜救、物资投送、态势感知，提升应急响应能力",
      gradient: "from-red-500 to-orange-400",
      bgColor: "bg-red-50",
      stats: "响应时间 < 15分钟"
    },
    {
      icon: Building2,
      title: "测绘建筑",
      description: "三维建模、地形测绘、工程监理，为建设项目保驾护航",
      gradient: "from-amber-500 to-yellow-400",
      bgColor: "bg-amber-50",
      stats: "精度达 ±5cm"
    },
  ];

  return (
    <section id="industries" className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-200 to-cyan-200 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-400 text-white text-sm font-semibold rounded-full mb-4">
            应用场景
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            行业应用
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            覆盖多个垂直领域的专业航空服务，助力行业数字化升级
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <article
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* 背景渐变 */}
                <div className={`absolute inset-0 ${industry.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative flex flex-col md:flex-row">
                  {/* 图标区域 */}
                  <div className="relative w-full md:w-48 h-48 md:h-auto flex items-center justify-center overflow-hidden">
                    {/* 渐变背景 */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} transition-transform duration-500 group-hover:scale-110`}></div>
                    
                    {/* 装饰圆圈 */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full border-2 border-white/30 animate-pulse"></div>
                      <div className="absolute w-24 h-24 rounded-full border-2 border-white/20"></div>
                    </div>
                    
                    {/* 图标 */}
                    <Icon className="relative w-16 h-16 text-white z-10 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" strokeWidth={1.5} />
                  </div>

                  {/* 内容区域 */}
                  <div className="relative flex-1 p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {industry.description}
                    </p>
                    
                    {/* 统计标签 */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 group-hover:bg-white rounded-full text-sm font-medium text-gray-700 transition-colors">
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${industry.gradient}`}></span>
                      {industry.stats}
                    </div>
                  </div>
                </div>

                {/* 底部装饰线 */}
                <div className={`absolute bottom-0 left-0 h-1.5 w-0 group-hover:w-full bg-gradient-to-r ${industry.gradient} transition-all duration-500`}></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
