export default function About() {
  const stats = [
    { value: "100+", label: "专利技术" },
    { value: "500+", label: "企业客户" },
    { value: "50万+", label: "飞行小时" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            关于祥云圣火
          </h2>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            祥云圣火航空科技有限公司是一家专注于智能无人飞行系统
            研发与应用的高新技术企业。公司拥有完整的无人机设计、制造、测试能力，
            以及先进的飞控算法和AI技术储备。
          </p>
          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            我们的团队汇聚了航空航天、人工智能、通信等领域的顶尖人才，
            致力于为客户提供安全、高效、智能的航空科技解决方案，
            助力各行业实现数字化转型和智能化升级。
          </p>

          <div className="flex flex-col sm:flex-row gap-12 sm:gap-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center sm:text-left">
                <span className="block text-4xl font-bold text-[#0a2540] mb-2">
                  {stat.value}
                </span>
                <span className="text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
