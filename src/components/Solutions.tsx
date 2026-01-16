"use client";

import { Plane, Package, Radio } from "lucide-react";

export default function Solutions() {
  const solutions = [
    {
      icon: Plane,
      title: "智能无人机系统",
      description: "自主研发的多旋翼及固定翼无人机，配备先进的飞控系统和AI算法",
      href: "/solutions/drones",
      gradient: "from-blue-500 to-cyan-400",
      bgGradient: "from-blue-50 to-cyan-50",
    },
    {
      icon: Package,
      title: "航空物流方案",
      description: "端到端的无人机配送解决方案，覆盖城市末端配送到偏远地区物流",
      href: "/solutions/logistics",
      gradient: "from-purple-500 to-pink-400",
      bgGradient: "from-purple-50 to-pink-50",
    },
    {
      icon: Radio,
      title: "智能巡检系统",
      description: "电力线路、石油管道、光伏电站等基础设施的自动化巡检方案",
      href: "/solutions/monitoring",
      gradient: "from-orange-500 to-red-400",
      bgGradient: "from-orange-50 to-red-50",
    },
  ];

  return (
    <section id="solutions" className="py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-full mb-4">
            核心业务
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            解决方案
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            为各行业提供定制化的智能航空解决方案，助力企业数字化转型
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <article
                key={index}
                className="group relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl overflow-hidden"
              >
                {/* 背景渐变效果 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* 顶部装饰线 */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${solution.gradient} transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100`}></div>

                {/* 图标容器 */}
                <div className="relative mb-6">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${solution.gradient} shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                  {/* 图标光晕 */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                </div>

                <h3 className="relative text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-cyan-500 transition-all duration-300">
                  {solution.title}
                </h3>
                
                <p className="relative text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>
                
                <a
                  href={solution.href || "#"}
                  className="relative inline-flex items-center gap-2 text-gray-900 font-semibold group-hover:text-blue-600 transition-colors"
                >
                  <span>了解详情</span>
                  <span className="transform transition-transform group-hover:translate-x-2">→</span>
                </a>

                {/* 右下角装饰 */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-gray-100 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
