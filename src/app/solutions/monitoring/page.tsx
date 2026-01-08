import { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "智能监测系统 - SparkFly",
  description:
    "基于无人机与传感器的智能巡检与环境监测系统，实现基础设施巡检、环境数据采集与风险预警的数字化升级。",
};

export default function MonitoringPage() {
  const features = [
    {
      icon: "📡",
      title: "多源传感器融合",
      description:
        "支持可见光、红外、激光雷达、多光谱等多类型传感器接入，实现丰富的数据采集能力",
    },
    {
      icon: "🧠",
      title: "AI智能识别",
      description:
        "基于计算机视觉与深度学习算法，自动识别裂纹、锈蚀、遮挡、异物等缺陷目标",
    },
    {
      icon: "🛰️",
      title: "自动航线巡检",
      description:
        "支持预设巡检航线、自动重复任务与定期巡检计划，减少人工操作强度",
    },
    {
      icon: "⚡",
      title: "基础设施守护",
      description:
        "面向电力、石化、光伏、风电等行业，进行线路、设备与场站的精细化巡检",
    },
    {
      icon: "🌍",
      title: "环境与生态监测",
      description:
        "实现大气、水体、噪音、植被覆盖度等环境指标监测，辅助环保与碳排放管理",
    },
    {
      icon: "📈",
      title: "数据分析与报表",
      description:
        "云端平台自动生成巡检报告、风险清单与趋势图表，支持第三方系统对接",
    },
  ];

  const applications = [
    {
      title: "电力与能源巡检",
      description: "输电线路、变电站、风电场、光伏电站等关键能源设施的定期巡检",
      icon: "⚙️",
    },
    {
      title: "城市基础设施",
      description: "桥梁、隧道、高架、边坡等城市基础设施的结构安全监测",
      icon: "🏙️",
    },
    {
      title: "油气与管道",
      description: "长输管道、油气站点的泄漏风险排查与走廊环境监控",
      icon: "🛢️",
    },
    {
      title: "环境保护",
      description: "水体富营养化、空气质量、噪声污染等环境指标的巡航监测",
      icon: "🌱",
    },
    {
      title: "自然灾害监测",
      description: "山体滑坡、洪涝、森林火灾等灾害隐患区域的高频巡检与预警",
      icon: "🌋",
    },
    {
      title: "园区与边界安防",
      description: "工业园区、港口、机场等重点区域的周界安防与行为识别",
      icon: "🚧",
    },
  ];

  const stats = [
    { label: "单次巡检里程", value: "50km" },
    { label: "识别准确率", value: "95%+" },
    { label: "数据留存年限", value: "5年+" },
    { label: "告警响应时间", value: "< 1min" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0a2540] via-[#1a4a7a] to-[#0d3a5c] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-16 left-10 w-72 h-72 bg-[#00d4ff] rounded-full blur-3xl"></div>
          <div className="absolute bottom-16 right-10 w-96 h-96 bg-[#00b4d8] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center text-white">
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20">
              解决方案
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                智能监测系统
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8 leading-relaxed">
              以无人机与智能传感器为基础，构建面向电力、能源、城市与环境的立体化智能监测网络，
              实现从“人工巡检”到“数据驱动”的数字化转型。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-white text-[#0a2540] px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                获取方案
              </a>
              <a
                href="#applications"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium border border-white/30 hover:bg-white hover:text-[#0a2540] transition-all duration-300"
              >
                查看场景
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              核心能力
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              从空中感知到云端分析的一体化智能监测能力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#00d4ff]/20 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>

                <div className="text-5xl mb-5">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-[#0a2540] to-[#1a4a7a] rounded-3xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold mb-2 text-[#00d4ff]">
                    {item.value}
                  </div>
                  <div className="text-sm md:text-base opacity-90">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              应用场景
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              覆盖能源、城市、环保与安防等多行业监测需求
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group"
              >
                <div className="text-5xl mb-5">{app.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {app.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {app.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}

