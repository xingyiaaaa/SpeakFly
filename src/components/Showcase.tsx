"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";

export default function Showcase() {
  const features = [
    { label: "自主研发", gradient: "from-blue-500 to-cyan-400" },
    { label: "AI智能", gradient: "from-purple-500 to-pink-400" },
    { label: "长续航", gradient: "from-green-500 to-emerald-400" },
    { label: "高精度", gradient: "from-orange-500 to-red-400" },
    { label: "全天候", gradient: "from-indigo-500 to-blue-400" }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-200 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            产品系列
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            产品展示
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            自主研发的高性能无人飞行系统，引领行业技术创新
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Main Image */}
          <div className="lg:col-span-2 h-96 lg:h-[500px] relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500">
            <Image
              src="/images/1.png"
              alt="主产品展示"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* 渐变遮罩 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* 悬浮信息 */}
            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white text-2xl font-bold mb-2">旗舰系列</h3>
              <p className="text-white/90">专业级多旋翼无人机系统</p>
            </div>

            {/* 角标 */}
            <div className="absolute top-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-900 shadow-lg">
              NEW
            </div>
          </div>

          {/* Side Images */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 h-60 lg:h-auto relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500">
              <Image
                src="/images/2.png"
                alt="产品展示1"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg font-bold">工业系列</h3>
              </div>
            </div>
            
            <div className="flex-1 h-60 lg:h-auto relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500">
              <Image
                src="/images/3.png"
                alt="产品展示2"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg font-bold">专业系列</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Tags */}
        <div className="flex justify-center flex-wrap gap-4">
          {features.map((feature) => (
            <span
              key={feature.label}
              className="group relative px-8 py-3 bg-white text-gray-800 rounded-full text-sm font-semibold border-2 border-gray-200 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden"
            >
              {/* 背景渐变 */}
              <span className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></span>
              
              {/* 文字 */}
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                {feature.label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
