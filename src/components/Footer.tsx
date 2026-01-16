"use client";

import { Plane, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    products: [
      { name: "无人机系统", href: "#" },
      { name: "飞控平台", href: "#" },
      { name: "云端服务", href: "#" },
    ],
    industries: [
      { name: "农业植保", href: "#" },
      { name: "电力巡检", href: "#" },
      { name: "应急救援", href: "#" },
      { name: "物流配送", href: "#" },
    ],
    company: [
      { name: "关于我们", href: "#about" },
      { name: "新闻动态", href: "#" },
      { name: "加入我们", href: "#" },
      { name: "联系方式", href: "#contact" },
    ],
  };

  const socialLinks = [
    { name: "微信", icon: "💬" },
    { name: "微博", icon: "📱" },
    { name: "抖音", icon: "🎵" },
    { name: "B站", icon: "📺" }
  ];

  const contactInfo = [
    { icon: Mail, text: "business@xyshenghuo.com" },
    { icon: Phone, text: "***-***-****" },
    { icon: MapPin, text: "北京市石景山区" }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0a1628] via-[#0d2847] to-[#0a1628] text-white relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* 顶部光效 */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">祥云圣火</h3>
                <p className="text-sm opacity-70">SparkFly Aviation</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              专注于智能无人飞行系统研发与应用的高新技术企业
            </p>
            <p className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              智领空域 · 创造未来
            </p>

            {/* 联系信息 */}
            <div className="mt-6 space-y-3">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg mb-6 relative inline-block">
              产品
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-bold text-lg mb-6 relative inline-block">
              行业
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Social */}
          <div>
            <h4 className="font-bold text-lg mb-6 relative inline-block">
              公司
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-gradient-to-r from-pink-400 to-transparent rounded-full"></span>
            </h4>
            <ul className="space-y-3 mb-8">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <h4 className="font-bold text-sm mb-4 text-white/90">关注我们</h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="group relative px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-white/30"
                  title={social.name}
                >
                  <span className="mr-1">{social.icon}</span>
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p className="flex items-center gap-2">
              <span>&copy; 2025 祥云圣火航空科技有限公司</span>
              <span className="hidden md:inline">|</span>
              <span>版权所有</span>
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                隐私政策
              </a>
              <a href="#" className="hover:text-white transition-colors">
                使用条款
              </a>
              <a href="#" className="hover:text-white transition-colors">
                ICP备案号
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
