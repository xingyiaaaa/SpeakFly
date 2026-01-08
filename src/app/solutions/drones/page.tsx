import { Metadata } from 'next';
import Contact from '@/components/Contact';

export const metadata: Metadata = {
  title: '智能无人机系统 - SparkFly',
  description: '祥云圣火自主研发的多旋翼及固定翼无人机系统，配备先进的飞控系统和AI算法，为各行业提供高效、安全、可靠的航空解决方案',
};

export default function DronesPage() {
  const features = [
    {
      icon: "🎯",
      title: "高精度定位",
      description: "采用RTK-GNSS定位技术，定位精度达到厘米级，确保飞行路径精确可控"
    },
    {
      icon: "🧠",
      title: "AI智能飞控",
      description: "集成深度学习算法，支持自主避障、智能路径规划、自动返航等智能功能"
    },
    {
      icon: "📡",
      title: "实时数据传输",
      description: "4G/5G双模通信，支持高清视频实时回传，延迟低于100ms"
    },
    {
      icon: "🔋",
      title: "长续航能力",
      description: "采用高能量密度锂电池，最大续航时间可达120分钟，作业半径15公里"
    },
    {
      icon: "🛡️",
      title: "多重安全保障",
      description: "配备冗余飞控系统、紧急降落伞、电子围栏等多重安全防护机制"
    },
    {
      icon: "🌐",
      title: "云端协同",
      description: "与祥云Arc云端管控平台无缝对接，支持多机协同作业和远程监控"
    }
  ];

  const specifications = [
    { label: "最大起飞重量", value: "25kg" },
    { label: "最大载重", value: "10kg" },
    { label: "最大飞行速度", value: "20m/s" },
    { label: "最大飞行高度", value: "5000m" },
    { label: "工作温度", value: "-20°C ~ 60°C" },
    { label: "防护等级", value: "IP54" },
    { label: "定位精度", value: "±2cm (RTK)" },
    { label: "图传距离", value: "15km" }
  ];

  const applications = [
    {
      title: "农业植保",
      description: "精准喷洒农药、施肥，提高作业效率，降低人工成本",
      icon: "🌾"
    },
    {
      title: "电力巡检",
      description: "自动巡检输电线路，识别缺陷隐患，保障电网安全运行",
      icon: "⚡"
    },
    {
      title: "测绘勘测",
      description: "高精度三维建模、地形测绘，广泛应用于工程建设领域",
      icon: "🗺️"
    },
    {
      title: "应急救援",
      description: "快速响应，执行搜救、物资投递等紧急任务",
      icon: "🚨"
    },
    {
      title: "环境监测",
      description: "大气、水质、噪音等环境数据采集，助力环保监管",
      icon: "🌍"
    },
    {
      title: "物流配送",
      description: "城市末端配送、偏远地区物流，提升配送效率",
      icon: "📦"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0a2540] via-[#1a4a7a] to-[#0d3a5c] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00b4d8] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center text-white">
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20">
              核心产品
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                智能无人机系统
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8 leading-relaxed">
              自主研发的多旋翼及固定翼无人机，配备先进的飞控系统和AI算法，
              为各行业提供高效、安全、可靠的航空解决方案
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-white text-[#0a2540] px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                立即咨询
              </a>
              <a
                href="#specifications"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium border border-white/30 hover:bg-white hover:text-[#0a2540] transition-all duration-300"
              >
                查看参数
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              核心特性
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              融合前沿科技，打造智能化、专业化的无人机系统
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

      {/* Specifications Section */}
      <section id="specifications" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              技术参数
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              专业级性能指标，满足各类应用场景需求
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0a2540] to-[#1a4a7a] rounded-3xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {specifications.map((spec, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold mb-2 text-[#00d4ff]">
                    {spec.value}
                  </div>
                  <div className="text-sm md:text-base opacity-90">
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              应用场景
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              广泛应用于多个行业领域，助力数字化转型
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

      {/* Advantages Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                为什么选择我们的无人机系统？
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#00b4d8] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      自主研发技术
                    </h3>
                    <p className="text-gray-600">
                      拥有完整的知识产权，核心技术自主可控，可根据客户需求定制开发
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#00b4d8] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      完善的售后支持
                    </h3>
                    <p className="text-gray-600">
                      提供专业培训、技术支持、设备维护等全方位服务保障
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#00b4d8] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      丰富的行业经验
                    </h3>
                    <p className="text-gray-600">
                      已服务数百家企业客户，积累了丰富的项目实施经验
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0a2540] to-[#1a4a7a] rounded-3xl p-8 md:p-12 text-white">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-3xl">
                      ✈️
                    </div>
                    <div>
                      <div className="text-2xl font-bold">500+</div>
                      <div className="text-sm opacity-80">成功案例</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-3xl">
                      🏆
                    </div>
                    <div>
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm opacity-80">客户满意度</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-3xl">
                      🌟
                    </div>
                    <div>
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-sm opacity-80">技术支持</div>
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
