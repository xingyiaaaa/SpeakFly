export default function Contact() {
  const contactInfo = [
    { label: "商务合作", value: "business@xyshenghuo.com" },
    { label: "客服热线", value: "400-888-8888" },
    { label: "公司地址", value: "北京市海淀区科技园区" },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#0a2540] via-[#1a4a7a] to-[#0d3a5c]">
      <div className="max-w-7xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">开启合作</h2>
        <p className="text-xl opacity-90 mb-8">
          联系我们，了解祥云圣火如何为您的业务赋能
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 mb-10">
          {contactInfo.map((info, index) => (
            <div key={index} className="flex flex-col gap-2">
              <span className="text-sm opacity-70">{info.label}</span>
              <span className="text-lg font-medium">{info.value}</span>
            </div>
          ))}
        </div>

        <a
          href="mailto:business@xyshenghuo.com"
          className="inline-flex items-center justify-center bg-white text-[#0a2540] px-10 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          立即联系
        </a>
      </div>
    </section>
  );
}
