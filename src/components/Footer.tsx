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

  const socialLinks = ["微信", "微博", "抖音", "B站"];

  return (
    <footer className="bg-[#0a1628] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-2">祥云圣火</h3>
            <p className="opacity-70 mb-4">航空科技有限公司</p>
            <p className="italic opacity-60">智领空域 · 创造未来</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-5 opacity-90">产品</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-5 opacity-90">行业</h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Social */}
          <div>
            <h4 className="font-semibold mb-5 opacity-90">公司</h4>
            <ul className="space-y-3 mb-6">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold mb-3 opacity-90">关注我们</h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
          <p>&copy; 2025 祥云圣火航空科技有限公司 版权所有</p>
          <div className="flex gap-6">
            <a href="#" className="hover:opacity-100 transition-opacity">
              隐私政策
            </a>
            <a href="#" className="hover:opacity-100 transition-opacity">
              使用条款
            </a>
            <a href="#" className="hover:opacity-100 transition-opacity">
              ICP备案号
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
