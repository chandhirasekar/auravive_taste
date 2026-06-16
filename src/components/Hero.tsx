"use client";

import Image from "next/image";

export default function Hero() {
  const handleScrollToProducts = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", "#products");
    }
  };


  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-emerald-950"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.avif"
          alt="Natural Forest Background"
          fill
          priority
          className="object-cover object-center opacity-40 scale-105 animate-[pulse_8s_infinite_alternate]"
        />
        {/* Sleek radial and linear gradient overlays for readability and modern aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/50 via-transparent to-black/35" />
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl animate-pulse z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-lime-500/10 blur-3xl animate-pulse z-0 delay-1000" />

      {/* Content */}
      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        {/* Dynamic badge */}
        <div
          data-aos="fade-down"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-lime-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-8 shadow-inner"
        >
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping" />
          100% Pure & Organic Superfoods
        </div>

        {/* Brand Name */}
        <h1
          data-aos="zoom-out"
          data-aos-delay="200"
          className="text-6xl sm:text-7xl md:text-8xl font-extrabold text-white mb-6 tracking-tight drop-shadow-2xl font-outfit"
        >
          Auravive
        </h1>

        {/* Tagline */}
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-2xl sm:text-3xl md:text-4xl text-emerald-100 font-light mb-6 tracking-wide drop-shadow-lg"
        >
          Taste the Goodness of Nature
        </p>

        {/* Description */}
        <p
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-lg sm:text-xl text-gray-200/90 max-w-2xl mx-auto mb-12 leading-relaxed drop-shadow"
        >
          Pure. Natural. Power-packed. Experience wholesome health and revitalized energy the Auravive way. Formulated for body, mind, and spirit.
        </p>

        {/* Interactive CTA Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="600"
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <a
            href="#products"
            onClick={handleScrollToProducts}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-lg shadow-green-900/30 hover:shadow-xl hover:shadow-green-500/20 hover:-translate-y-1 hover:scale-105 active:translate-y-0 text-center"
          >
            Shop Popular Products
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
              window.history.pushState(null, "", "#about");
            }}
            className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:translate-y-0 text-center"
          >
            Learn Our Story
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
        <span className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold animate-pulse">
          Scroll Down
        </span>
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            window.history.pushState(null, "", "#about");
          }}
          className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center p-1 cursor-pointer hover:border-white/60 transition-colors"
          aria-label="Scroll to About Section"
        >
          <div className="w-1.5 h-3 bg-lime-400 rounded-full animate-[bounce_2s_infinite]" />
        </a>
      </div>
    </section>
  );
}
