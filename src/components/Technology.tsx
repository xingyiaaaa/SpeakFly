"use client";

import { CheckCircle2, Cloud, Cpu, Shield } from "lucide-react";

export default function Technology() {
  const features = [
    { icon: Cloud, text: "实时航迹监控与调度", color: "text-blue-500" },
    { icon: Cpu, text: "自主避障与路径规划", color: "text-purple-500" },
    { icon: Shield, text: "多机协同作业", color: "text-green-500" },
    { icon: CheckCircle2, text: "数据采集与分析", color: "text-orange-500" },
    { icon: CheckCircle2, text: "远程固件升级", color: "text-pink-500" },
  ];

  return (
    <section id="technology" className="py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-full mb-6">
              核心技术
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              云端智能管控平台
            </h2>
            
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-xl shadow-lg">
                祥云 Arc 系统
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                v2.0
              </span>
            </div>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              基于云原生架构的无人机集群管理平台，为您提供全方位的智能化管理体验
            </p>
            
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-x-2"
                  >
                    <div className={`p-2 rounded-lg bg-gradient-to-br from-gray-100 to-gray-50 group-hover:from-blue-50 group-hover:to-purple-50 transition-colors`}>
                      <Icon className={`w-5 h-5 ${feature.color}`} strokeWidth={2} />
                    </div>
                    <span className="text-gray-800 font-medium">{feature.text}</span>
                  </div>
                );
              })}
            </div>
            
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              <span>了解平台</span>
              <span className="transform transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Platform Mockup */}
          <div className="flex-1 w-full">
            <div className="relative">
              {/* 光晕效果 */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-20 blur-2xl"></div>
              
              <div className="relative bg-gradient-to-br from-[#0a1628] to-[#1e293b] rounded-3xl overflow-hidden shadow-2xl border border-gray-700">
                {/* Header */}
                <div className="px-6 py-4 bg-[#1e293b]/80 backdrop-blur-sm flex items-center justify-between border-b border-gray-700">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    <span className="text-xs text-gray-400">实时在线</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex h-80">
                  {/* Sidebar */}
                  <div className="w-16 bg-[#1e293b]/50 border-r border-gray-700 flex flex-col items-center py-6 gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30"></div>
                    <div className="w-10 h-10 rounded-lg bg-gray-700/50"></div>
                    <div className="w-10 h-10 rounded-lg bg-gray-700/50"></div>
                  </div>
                  
                  {/* Main Content */}
                  <div className="flex-1 p-6 flex flex-col gap-4">
                    {/* Map Area */}
                    <div className="flex-1 bg-gradient-to-br from-blue-900/40 to-purple-900/40 rounded-2xl border border-blue-500/20 relative overflow-hidden">
                      {/* 模拟地图网格 */}
                      <div className="absolute inset-0 opacity-20" style={{
                        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                                         linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
                        backgroundSize: '30px 30px'
                      }}></div>
                      
                      {/* 模拟无人机位置 */}
                      <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
                      <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-blue-500 rounded-full"></div>
                      
                      <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                      <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-purple-500 rounded-full"></div>
                    </div>
                    
                    {/* Stats Cards */}
                    <div className="flex gap-3">
                      <div className="flex-1 h-16 bg-[#1e293b]/80 rounded-xl border border-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-blue-400 text-lg font-bold">12</div>
                          <div className="text-gray-500 text-xs">在线设备</div>
                        </div>
                      </div>
                      <div className="flex-1 h-16 bg-[#1e293b]/80 rounded-xl border border-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-green-400 text-lg font-bold">98%</div>
                          <div className="text-gray-500 text-xs">任务成功率</div>
                        </div>
                      </div>
                      <div className="flex-1 h-16 bg-[#1e293b]/80 rounded-xl border border-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-purple-400 text-lg font-bold">2.5h</div>
                          <div className="text-gray-500 text-xs">平均续航</div>
                        </div>
                      </div>
                    </div>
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
