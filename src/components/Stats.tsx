"use client";

export default function Stats() {
  const stats = [
    { value: "5000亿", label: "2025年低空经济市场规模" },
    { value: "1.5万亿", label: "2030年预测市场规模", highlight: true },
    { value: "30%+", label: "年均增长率" },
  ];

  return (
    <section className="py-24 bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">市场机遇</h2>
          <p className="text-lg opacity-80">
            低空经济正在快速增长，智能航空技术需求激增
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-12 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 relative overflow-hidden group ${
                stat.highlight
                  ? "bg-[#0a2540] border-[#0a2540]"
                  : "bg-white/5 border-white/10 hover:border-[#00d4ff]/30"
              }`}
            >
              <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-radial-gradient opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <span className="block text-4xl md:text-5xl font-bold mb-3 relative z-10">
                {stat.value}
              </span>
              <span className="text-base opacity-80 relative z-10">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bg-radial-gradient {
          background: radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%);
        }
      `}</style>
    </section>
  );
}
