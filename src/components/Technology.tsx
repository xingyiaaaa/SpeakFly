export default function Technology() {
  const features = [
    "实时航迹监控与调度",
    "自主避障与路径规划",
    "多机协同作业",
    "数据采集与分析",
    "远程固件升级",
  ];

  return (
    <section id="technology" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              云端智能管控平台
            </h2>
            <p className="text-xl text-[#0a2540] font-semibold mb-5">
              祥云 Arc 系统
            </p>
            <p className="text-gray-600 mb-6">
              基于云原生架构的无人机集群管理平台，实现：
            </p>
            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-800">
                  <span className="text-[#00b4d8] font-bold mr-3">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="inline-flex items-center justify-center bg-[#0a2540] text-white px-8 py-4 rounded-full font-medium hover:bg-[#061829] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              了解平台
            </a>
          </div>

          {/* Platform Mockup */}
          <div className="flex-1 w-full">
            <div className="bg-[#0a1628] rounded-2xl overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="px-4 py-3 bg-[#1e293b] flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              {/* Content */}
              <div className="flex h-72">
                <div className="w-14 bg-[#1e293b]"></div>
                <div className="flex-1 p-5 flex flex-col gap-4">
                  <div className="flex-1 bg-gradient-to-br from-blue-800 to-blue-500 rounded-lg opacity-60"></div>
                  <div className="flex gap-3">
                    <div className="flex-1 h-12 bg-[#1e293b] rounded-md"></div>
                    <div className="flex-1 h-12 bg-[#1e293b] rounded-md"></div>
                    <div className="flex-1 h-12 bg-[#1e293b] rounded-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
