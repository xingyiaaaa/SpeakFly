"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      name: "解决方案",
      href: "#solutions",
      dropdown: [
        { name: "无人机系统", href: "/solutions/drones" },
        { name: "航空物流", href: "/solutions/logistics" },
        { name: "智能监测", href: "/solutions/monitoring" },
      ]
    },
    {
      name: "行业应用",
      href: "#industries",
      dropdown: [
        { name: "农业植保", href: "#" },
        { name: "电力巡检", href: "#" },
        { name: "应急救援", href: "#" },
        { name: "物流配送", href: "#" },
      ]
    },
    { name: "核心技术", href: "#technology" },
    { name: "关于我们", href: "#about" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled
        ? "bg-white/98 backdrop-blur-xl shadow-lg"
        : "bg-white/95 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="/"
              className="text-2xl font-bold text-[#0a2540] hover:text-[#1a4a7a] transition-colors relative group"
            >
              SparkFly
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00d4ff] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <a
                  href={item.href}
                  className="text-gray-700 hover:text-[#0a2540] py-2 text-sm font-medium transition-colors relative"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff] transition-all duration-300 group-hover:w-full"></span>
                </a>
                {item.dropdown && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="py-3">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-5 py-2.5 text-gray-700 hover:text-[#0a2540] hover:bg-gray-50 text-sm transition-colors"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="bg-[#0a2540] text-white px-7 py-3 rounded-full hover:bg-[#061829] transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              联系我们
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-[#0a2540] focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? "max-h-screen" : "max-h-0"
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-2 bg-white border-t shadow-lg">
          {navItems.map((item) => (
            <div key={item.name}>
              <a
                href={item.href}
                className="block px-4 py-3 text-gray-700 hover:text-[#0a2540] hover:bg-gray-50 rounded-xl text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
              {item.dropdown && (
                <div className="pl-6 space-y-1">
                  {item.dropdown.map((subItem) => (
                    <a
                      key={subItem.name}
                      href={subItem.href}
                      className="block px-4 py-2 text-gray-500 hover:text-[#0a2540] text-sm transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="#contact"
            className="block mx-4 mt-4 py-3 bg-[#0a2540] text-white rounded-full text-base font-medium text-center hover:bg-[#061829] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            联系我们
          </a>
        </div>
      </div>
    </nav>
  );
}
