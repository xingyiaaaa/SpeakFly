"use client";

import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 flex items-center relative overflow-hidden">
      {/* Background Container */}
      <div className="absolute inset-0 z-0">
        {/* 左侧1/4纯黑色背景 */}
        <div className="absolute inset-0 bg-[#0a0a0a]"></div>

        {/* 视频容器 - 向右偏移1/4，占据右侧3/4 */}
        <div className="absolute top-0 bottom-0 left-1/4 right-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/images/video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 渐变遮罩层 - 从左侧黑色渐变到透明 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a] via-25% to-transparent to-60%"></div>

        {/* 额外的柔和过渡层 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0a1628]/40 via-30% to-transparent to-50%"></div>

        {/* 底部渐变，增加层次感 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center min-h-[calc(100vh-5rem)]">

          {/* 左侧文字内容 */}
          <div className="flex-1 text-white py-12 lg:py-0 lg:pr-12">
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20 animate-fade-in">
              领先的航空科技企业
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                引领航空科技
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] bg-clip-text text-transparent">
                创新未来
              </span>
            </h1>

            <p className="text-xl md:text-2xl font-light opacity-95 mb-6 animate-fade-in-up animation-delay-200">
              智能无人飞行系统 · 开启未来航空新时代
            </p>

            <p className="text-base lg:text-lg opacity-80 max-w-xl mb-10 leading-relaxed animate-fade-in-up animation-delay-400">
              祥云圣火航空科技有限公司致力于研发下一代智能无人飞行器，
              为各行业提供高效、安全、可靠的航空解决方案。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0a2540] px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <span>了解更多</span>
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium border border-white/30 hover:bg-white hover:text-[#0a2540] transition-all duration-300"
              >
                预约演示
              </a>
            </div>
          </div>

          {/* 右侧视频/无人机展示区域（视觉占位，实际由背景视频呈现） */}
          <div className="hidden lg:flex flex-1 items-center justify-center relative">
            {/* 装饰性元素框 - 突出右侧视频中的无人机 */}
            <div className="relative w-full max-w-lg aspect-square">
              {/* 外圈发光效果 */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00d4ff]/20 to-transparent blur-3xl animate-pulse-slow"></div>

              {/* 科技感装饰圆环 */}
              <div className="absolute inset-8 rounded-full border border-white/10"></div>
              <div className="absolute inset-16 rounded-full border border-[#00d4ff]/20 animate-spin-slow"></div>
              <div className="absolute inset-24 rounded-full border-2 border-dashed border-white/10 animate-spin-reverse"></div>

              {/* 中心点 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#00d4ff] shadow-lg shadow-[#00d4ff]/50 animate-pulse"></div>

              {/* 数据点装饰 */}
              <div className="absolute top-1/4 right-1/4 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-xs text-white/80">在线</span>
              </div>

              <div className="absolute bottom-1/3 left-1/6 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="text-xs text-[#00d4ff]">ALT</span>
                <span className="text-xs text-white/80">120m</span>
              </div>

              <div className="absolute top-1/3 left-1/5 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="text-xs text-[#00d4ff]">SPD</span>
                <span className="text-xs text-white/80">15m/s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部滚动提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-scroll-down"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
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
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        @keyframes scroll-down {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(6px);
            opacity: 0.5;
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
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-scroll-down {
          animation: scroll-down 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
