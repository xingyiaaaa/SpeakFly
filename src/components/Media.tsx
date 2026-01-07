export default function Media() {
  const mediaLogos = ["新华社", "央视财经", "人民日报", "科技日报", "36氪"];

  return (
    <section className="py-20 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-xl text-gray-500 mb-10">媒体报道</h2>
        <div className="flex justify-center items-center flex-wrap gap-12 md:gap-16">
          {mediaLogos.map((logo) => (
            <div
              key={logo}
              className="text-lg font-semibold text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
