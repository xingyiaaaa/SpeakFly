"use client";

import Image from "next/image";

export default function Showcase() {
  const features = ["自主研发", "AI智能", "长续航", "高精度", "全天候"];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            产品展示
          </h2>
          <p className="text-lg text-gray-600">
            自主研发的高性能无人飞行系统
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Main Image */}
          <div className="lg:col-span-2 h-80 lg:h-96 relative rounded-2xl overflow-hidden bg-gray-100 group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <Image
              src="/images/1.png"
              alt="主产品展示"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/10 to-[#00b4d8]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Side Images */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 h-44 lg:h-auto relative rounded-2xl overflow-hidden bg-gray-100 group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <Image
                src="/images/2.png"
                alt="产品展示1"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex-1 h-44 lg:h-auto relative rounded-2xl overflow-hidden bg-gray-100 group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <Image
                src="/images/3.png"
                alt="产品展示2"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Feature Tags */}
        <div className="flex justify-center flex-wrap gap-3">
          {features.map((feature) => (
            <span
              key={feature}
              className="px-7 py-3 bg-gray-100 text-gray-800 rounded-full text-sm font-medium border border-gray-200 cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0a2540] hover:to-[#1a4a7a] hover:text-white hover:-translate-y-1 hover:shadow-md hover:border-transparent"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
