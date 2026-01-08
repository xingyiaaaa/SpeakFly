import { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "航空物流方案 - SparkFly",
  description:
    "端到端的无人机航空物流方案，覆盖城市末端配送和偏远地区补给，支持冷链、生鲜、应急物资等多场景运输。",
};

export default function LogisticsPage() {
  const features = [
    {
      icon: "📦",
      title: "端到端配送",
      description:
        "支持仓储、干线、支线、末端一体化的航空物流流程管理，降低整体配送成本",
    },
    {
      icon: "🧊",
      title: "冷链保障",
      description:
        "可选冷链舱体与温控监测，适用于生鲜、医疗、疫苗等对温度敏感的物资运输",
    },
    {
      icon: "🚀",
      title: "快速响应",
      description:
        "分钟级起飞，远程调度；在拥堵或受灾场景下仍可保障物资快速送达",
    },
    {
      icon: "🌐",
      title: "全程可视化",
      description:
        "云端平台实时监控航线、货物状态和环境数据，异常自动告警与干预",
    },
    {
      icon: "🛡️",
      title: "安全合规",
      description:
        "支持电子围栏、冗余飞控与紧急迫降，符合低空安全与行业监管要求",
    },
    {
      icon: "⏱️",
      title: "高效调度",
      description:
        "智能路径规划与多机协同调度，优先级与载重自动匹配，提升运力利用率",
    },
  ];

  const applications = [
    {
      title: "城市即时配送",
      description: "缓解城市拥堵，覆盖3-15公里末端配送场景，分钟级送达",
      icon: "🏙️",
    },
    {
      title: "偏远地区补给",
      description: "跨越复杂地形，将药品、食品、应急物资送至偏远区域",
      icon: "⛰️",
    },
    {
      title: "医疗与应急",
      description: "血液、疫苗、急救药品的快速配送，支持夜航与特批航线",
      icon: "🏥",
    },
    {
      title: "工业园区物流",
      description: "园区内零件/样品/工单快速周转，提高生产线响应速度",
      icon: "🏭",
    },
    {
      title: "海岛与跨河运输",
      description: "跨水域短途物流，缩短传统船运/车运时间成本",
      icon: "🌊",
    },
    {
      title: "应急救灾投送",
      description: "灾情中保持通联，投送通信设备、食品和医疗包",
      icon: "🆘",
    },
  ];

  const stats = [
    { label: "单次最大载重", value: "10kg" },
    { label: "单程最大航程", value: "20km" },
    { label: "单架次最高速度", value: "20m/s" },
    { label: "日均调度效率", value: "200+ 架次" },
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
                航空物流方案
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8 leading-relaxed">
              以无人机为核心的端到端航空物流体系，覆盖城市、园区、偏远地区和应急场景，
              提供快速、安全、可追踪的物资配送服务。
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
              从飞行器、航线到云端调度的完整物流能力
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
              覆盖高频物流、特殊保障和应急救援等多元场景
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
