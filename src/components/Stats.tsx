"use client";

import { TrendingUp, Target, Zap } from "lucide-react";

export default function Stats() {
  const stats = [
    { 
      value: "5000亿", 
      label: "2025年低空经济市场规模",
      icon: Target,
      color: "from-blue-400 to-cyan-400"
    },
    { 
      value: "1.5万亿", 
      label: "2030年预测市场规模", 
      highlight: true,
      icon: TrendingUp,
      color: "from-purple-400 to-pink-400"
    },
    { 
      value: "30%+", 
      label: "年均增长率",
      icon: Zap,
      color: "from-orange-400 to-red-400"
    },
  ];

  return (
    <section className="py-32 bg-gradient-to-br from-[#0a1628] via-[#0d2847] to-[#0a1628] text-white relative overflow-hidden">
      {/* 动态背景网格 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* 光效装饰 */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 text-white text-sm font-semibold rounded-full mb-4">
            行业洞察
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            市场机遇
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            低空经济正在快速增长，智能航空技术需求激增
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`group relative text-center p-10 rounded-3xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-4 hover:scale-105 overflow-hidden ${
                  stat.highlight
                    ? "bg-gradient-to-br from-blue-600/30 to-purple-600/30 border-2 border-blue-400/50"
                    : "bg-white/5 border border-white/10 hover:border-cyan-400/50"
                }`}
              >
                {/* 背景光效 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                {/* 旋转光圈 */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
                
                {/* 内容容器 */}
                <div className="relative z-10">
                  {/* 图标 */}
                  <div className="flex justify-center mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* 数值 */}
                  <span className={`block text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent transition-all duration-300`}>
                    {stat.value}
                  </span>
                  
                  {/* 标签 */}
                  <span className="text-base md:text-lg opacity-90 font-medium">
                    {stat.label}
                  </span>

                  {/* 底部装饰线 */}
                  <div className={`mt-6 h-1 w-0 group-hover:w-full mx-auto bg-gradient-to-r ${stat.color} rounded-full transition-all duration-500`}></div>
                </div>

                {/* 角落装饰 */}
                {stat.highlight && (
                  <div className="absolute top-4 right-4">
                    <span className="flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 底部说明 */}
        <div className="mt-16 text-center">
          <p className="text-sm opacity-60">
            数据来源：中国民航局、工信部低空经济发展报告
          </p>
        </div>
      </div>
    </section>
  );
}
