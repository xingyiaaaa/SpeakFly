"use client";

import { Award, Users, Clock } from "lucide-react";

export default function About() {
  const stats = [
    { 
      icon: Award,
      value: "100+", 
      label: "专利技术",
      gradient: "from-blue-500 to-cyan-400"
    },
    { 
      icon: Users,
      value: "500+", 
      label: "企业客户",
      gradient: "from-purple-500 to-pink-400"
    },
    { 
      icon: Clock,
      value: "50万+", 
      label: "飞行小时",
      gradient: "from-orange-500 to-red-400"
    },
  ];

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #0a2540 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* 左侧内容 */}
          <div>
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-full mb-6">
              关于我们
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              关于祥云圣火
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                祥云圣火航空科技有限公司是一家专注于<span className="text-blue-600 font-semibold">智能无人飞行系统研发与应用</span>的高新技术企业。公司拥有完整的无人机设计、制造、测试能力，以及先进的飞控算法和AI技术储备。
              </p>
              <p>
                我们的团队汇聚了<span className="text-purple-600 font-semibold">航空航天、人工智能、通信</span>等领域的顶尖人才，致力于为客户提供安全、高效、智能的航空科技解决方案，助力各行业实现数字化转型和智能化升级。
              </p>
            </div>

            {/* 核心价值 */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {["创新驱动", "品质至上", "客户第一"].map((value, index) => (
                <div key={index} className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="text-2xl mb-2">✨</div>
                  <div className="text-sm font-semibold text-gray-800">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧统计数据 */}
          <div className="grid grid-cols-1 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                >
                  {/* 背景渐变 */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <div className="relative flex items-center gap-6">
                    {/* 图标 */}
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                    
                    {/* 数据 */}
                    <div>
                      <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
                        {stat.value}
                      </div>
                      <div className="text-gray-600 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </div>

                  {/* 装饰线 */}
                  <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${stat.gradient} transition-all duration-500`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
