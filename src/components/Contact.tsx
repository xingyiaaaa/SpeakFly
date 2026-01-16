"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    { 
      icon: Mail,
      label: "商务合作", 
      value: "************",
      gradient: "from-blue-400 to-cyan-400"
    },
    { 
      icon: Phone,
      label: "客服热线", 
      value: "***-***-****",
      gradient: "from-purple-400 to-pink-400"
    },
    { 
      icon: MapPin,
      label: "公司地址", 
      value: "北京市石景山区金安中海财富中心A座",
      gradient: "from-orange-400 to-red-400"
    },
  ];

  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-[#0a2540] via-[#0d2847] to-[#1a4a7a] relative overflow-hidden">
      {/* 动态背景 */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        {/* 网格背景 */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold rounded-full mb-4">
            联系我们
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            开启合作
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            联系我们，了解祥云圣火如何为您的业务赋能
          </p>
        </div>

        {/* 联系信息卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl overflow-hidden"
              >
                {/* 背景光效 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                {/* 图标 */}
                <div className="relative flex justify-center mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${info.gradient} shadow-lg transform transition-all duration-500 group-hover:scale-110`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* 内容 */}
                <div className="relative text-center">
                  <span className="block text-sm text-white/70 mb-2 font-medium">
                    {info.label}
                  </span>
                  <span className="block text-lg text-white font-semibold">
                    {info.value}
                  </span>
                </div>

                {/* 底部装饰线 */}
                <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${info.gradient} transition-all duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* CTA按钮 */}
        <div className="text-center">
          <a
            href="mailto:business@xyshenghuo.com"
            className="group inline-flex items-center gap-3 bg-white text-[#0a2540] px-12 py-5 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:-translate-y-1 relative overflow-hidden"
          >
            {/* 按钮光效 */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            
            <span className="relative">立即联系</span>
            <Send className="relative w-5 h-5 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          
          <p className="mt-6 text-white/60 text-sm">
            我们将在24小时内回复您的咨询
          </p>
        </div>
      </div>
    </section>
  );
}
