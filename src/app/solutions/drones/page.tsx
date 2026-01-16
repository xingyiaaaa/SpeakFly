"use client";

import { Metadata } from 'next';
import Contact from '@/components/Contact';
import { Target, Brain, Radio, Battery, Shield, Cloud, CheckCircle2, TrendingUp, Users, Clock } from 'lucide-react';

// Note: Metadata export removed for client component
// Add metadata in layout.tsx or use generateMetadata for dynamic metadata

export default function DronesPage() {
  const features = [
    {
      icon: Target,
      title: "高精度定位",
      description: "采用RTK-GNSS定位技术，定位精度达到厘米级，确保飞行路径精确可控",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: Brain,
      title: "AI智能飞控",
      description: "集成深度学习算法，支持自主避障、智能路径规划、自动返航等智能功能",
      gradient: "from-purple-500 to-pink-400"
    },
    {
      icon: Radio,
      title: "实时数据传输",
      description: "4G/5G双模通信，支持高清视频实时回传，延迟低于100ms",
      gradient: "from-green-500 to-emerald-400"
    },
    {
      icon: Battery,
      title: "长续航能力",
      description: "采用高能量密度锂电池，最大续航时间可达120分钟，作业半径15公里",
      gradient: "from-orange-500 to-red-400"
    },
    {
      icon: Shield,
      title: "多重安全保障",
      description: "配备冗余飞控系统、紧急降落伞、电子围栏等多重安全防护机制",
      gradient: "from-indigo-500 to-blue-400"
    },
    {
      icon: Cloud,
      title: "云端协同",
      description: "与祥云Arc云端管控平台无缝对接，支持多机协同作业和远程监控",
      gradient: "from-teal-500 to-cyan-400"
    }
  ];

  const specifications = [
    { label: "最大起飞重量", value: "25kg", icon: "⚖️" },
    { label: "最大载重", value: "10kg", icon: "📦" },
    { label: "最大飞行速度", value: "20m/s", icon: "⚡" },
    { label: "最大飞行高度", value: "5000m", icon: "📈" },
    { label: "工作温度", value: "-20°C ~ 60°C", icon: "🌡️" },
    { label: "防护等级", value: "IP54", icon: "💧" },
    { label: "定位精度", value: "±2cm (RTK)", icon: "🎯" },
    { label: "图传距离", value: "15km", icon: "📡" }
  ];

  const applications = [
    {
      title: "农业植保",
      description: "精准喷洒农药、施肥，提高作业效率，降低人工成本",
      icon: "🌾",
      gradient: "from-green-500 to-emerald-400",
      stats: "覆盖 100万+ 亩"
    },
    {
      title: "电力巡检",
      description: "自动巡检输电线路，识别缺陷隐患，保障电网安全运行",
      icon: "⚡",
      gradient: "from-blue-500 to-cyan-400",
      stats: "巡检 5000+ 公里"
    },
    {
      title: "测绘勘测",
      description: "高精度三维建模、地形测绘，广泛应用于工程建设领域",
      icon: "🗺️",
      gradient: "from-purple-500 to-pink-400",
      stats: "精度 ±5cm"
    },
    {
      title: "应急救援",
      description: "快速响应，执行搜救、物资投递等紧急任务",
      icon: "🚨",
      gradient: "from-red-500 to-orange-400",
      stats: "响应 < 15分钟"
    },
    {
      title: "环境监测",
      description: "大气、水质、噪音等环境数据采集，助力环保监管",
      icon: "🌍",
      gradient: "from-teal-500 to-cyan-400",
      stats: "监测点 1000+"
    },
    {
      title: "物流配送",
      description: "城市末端配送、偏远地区物流，提升配送效率",
      icon: "📦",
      gradient: "from-orange-500 to-yellow-400",
      stats: "日均 200+ 单"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0a2540] via-[#0d2847] to-[#1a4a7a] overflow-hidden">
        {/* 动态背景 */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          {/* 网格背景 */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center text-white">
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20 animate-fade-in">
              核心产品
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                智能无人机系统
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
              自主研发的多旋翼及固定翼无人机，配备先进的飞控系统和AI算法，
              为各行业提供高效、安全、可靠的航空解决方案
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-white text-[#0a2540] px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <span>立即咨询</span>
                <CheckCircle2 className="w-5 h-5 transform transition-transform group-hover:scale-110" />
              </a>
              <a
                href="#specifications"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full text-lg font-semibold border border-white/30 hover:bg-white hover:text-[#0a2540] transition-all duration-300"
              >
                查看参数
              </a>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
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
          .animate-fade-in {
            animation: fade-in 0.8s ease;
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.8s ease forwards;
            opacity: 0;
          }
          .animation-delay-200 {
            animation-delay: 0.2s;
          }
          .animation-delay-400 {
            animation-delay: 0.4s;
          }
        `}</style>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-200 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-full mb-4">
              技术优势
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              核心特性
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              融合前沿科技，打造智能化、专业化的无人机系统
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl overflow-hidden"
                >
                  {/* 背景渐变 */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  {/* 顶部装饰线 */}
                  <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${feature.gradient} transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100`}></div>

                  {/* 图标 */}
                  <div className="relative mb-6">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  <h3 className="relative text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="specifications" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-400 text-white text-sm font-semibold rounded-full mb-4">
              性能参数
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              技术参数
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              专业级性能指标，满足各类应用场景需求
            </p>
          </div>

          <div className="relative">
            {/* 光晕效果 */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl"></div>
            
            <div className="relative bg-gradient-to-br from-[#0a2540] via-[#0d2847] to-[#1a4a7a] rounded-3xl p-8 md:p-12 text-white overflow-hidden">
              {/* 背景网格 */}
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                                 linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                backgroundSize: '30px 30px'
              }}></div>

              <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {specifications.map((spec, index) => (
                  <div key={index} className="group text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-2">
                    <div className="text-4xl mb-3">{spec.icon}</div>
                    <div className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {spec.value}
                    </div>
                    <div className="text-sm md:text-base text-white/80">
                      {spec.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tr from-green-200 to-cyan-200 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-400 text-white text-sm font-semibold rounded-full mb-4">
              应用领域
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              应用场景
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              广泛应用于多个行业领域，助力数字化转型
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl overflow-hidden"
              >
                {/* 背景渐变 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* 顶部装饰线 */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${app.gradient} transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100`}></div>

                <div className="relative">
                  <div className="text-5xl mb-5">{app.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {app.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {app.description}
                  </p>
                  
                  {/* 统计标签 */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 group-hover:bg-white rounded-full text-sm font-medium text-gray-700 transition-colors">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${app.gradient}`}></span>
                    {app.stats}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-red-400 text-white text-sm font-semibold rounded-full mb-6">
                选择我们
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                为什么选择我们的无人机系统？
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      自主研发技术
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      拥有完整的知识产权，核心技术自主可控，可根据客户需求定制开发
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      完善的售后支持
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      提供专业培训、技术支持、设备维护等全方位服务保障
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      丰富的行业经验
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      已服务数百家企业客户，积累了丰富的项目实施经验
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* 光晕效果 */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl"></div>
              
              <div className="relative bg-gradient-to-br from-[#0a2540] via-[#0d2847] to-[#1a4a7a] rounded-3xl p-10 md:p-12 text-white overflow-hidden">
                {/* 背景网格 */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }}></div>

                <div className="relative space-y-8">
                  <div className="flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                      <TrendingUp className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-3xl font-bold mb-1">500+</div>
                      <div className="text-sm text-white/80">成功案例</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                      <Users className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-3xl font-bold mb-1">98%</div>
                      <div className="text-sm text-white/80">客户满意度</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                      <Clock className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-3xl font-bold mb-1">24/7</div>
                      <div className="text-sm text-white/80">技术支持</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}
