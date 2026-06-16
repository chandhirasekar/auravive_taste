"use client";

import Image from "next/image";

export default function About() {
  const values = [
    {
      title: "100% Natural & Organic",
      description: "All our products are made from pure, organic ingredients harvested directly from sustainable farms. Absolutely zero artificial preservatives, additives, or chemicals.",
      icon: (
        <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bg: "bg-green-100/60",
    },
    {
      title: "Rigorously Lab Tested",
      description: "Every Single batch undergoes strict laboratory analysis to verify its purity, safety, nutritional contents, and standard compliance. Quality is our highest commitment.",
      icon: (
        <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      bg: "bg-emerald-100/60",
    },
    {
      title: "Health & Wellness First",
      description: "Formulated using traditional wisdom combined with modern nutritional science to support your immunity, digestions, energy levels, and long term health.",
      icon: (
        <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      bg: "bg-lime-100/60",
    },
  ];

  const stats = [
    { value: "100%", label: "Pure & Organic" },
    { value: "Non-GMO", label: "Certified Raw Goods" },
    { value: "ISO batch", label: "Lab Tested Quality" },
    { value: "500+", label: "Happy Customers" },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-green-50/30 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Text content */}
          <div className="lg:col-span-7" data-aos="fade-right">
            <span className="text-sm font-bold text-green-700 uppercase tracking-widest block mb-3">Our Mission</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight font-outfit">
              Crafting Pure Health from the Heart of Nature
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              At Auravive, we believe that true wellness begins where nature thrives. Our journey started with a simple vision: to bring authentic, natural health products from the leaf straight to your life, without compromising on purity or taste.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Every blend, powder, and malt we formulate represents a careful selection of ingredients known for their health benefits. We combine ancient Ayurvedic formulas with modern testing procedures to create food supplements that naturally support your daily vitality.
            </p>
            
            {/* Quick highlights list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  ✓
                </div>
                <span className="font-semibold text-gray-700">Sustainably Harvested</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  ✓
                </div>
                <span className="font-semibold text-gray-700">100% Vegan & Raw</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  ✓
                </div>
                <span className="font-semibold text-gray-700">Zero Artificial Sugars</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  ✓
                </div>
                <span className="font-semibold text-gray-700">Gluten-Free & Clean Label</span>
              </div>
            </div>
          </div>

          {/* Graphic/Image representation */}
          <div className="lg:col-span-5 relative" data-aos="fade-left">
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/auravive_avatar.jpg"
                alt="Natural Health and Wellness Collage"
                fill
                className="object-cover"
              />
              {/* Overlay styling */}
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/40 via-transparent to-transparent" />
            </div>
            
            {/* Floating absolute card */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-green-50 max-w-[240px]">
              <span className="text-4xl font-extrabold text-green-700 block mb-1">100%</span>
              <h4 className="font-bold text-gray-800 text-sm mb-1">Satisfaction Guarantee</h4>
              <p className="text-xs text-gray-500">Love the taste and health benefits or your money back.</p>
            </div>
          </div>
        </div>

        {/* Why Choose Us: Values Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-sm font-bold text-green-700 uppercase tracking-widest block mb-3">Why Choose Auravive?</span>
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight font-outfit">
              Wholesome Nutrition You Can Trust
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100/50 hover:shadow-xl hover:border-green-100 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className={`w-16 h-16 ${val.bg} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {val.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                  {val.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Stats Bar */}
        <div 
          data-aos="zoom-in"
          className="bg-gradient-to-r from-green-800 to-green-950 text-white rounded-3xl p-10 md:p-12 shadow-xl shadow-green-950/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col justify-center border-r last:border-0 border-white/10 px-4">
                <span className="text-3xl md:text-4xl font-extrabold text-lime-400 mb-2 font-outfit">
                  {stat.value}
                </span>
                <span className="text-sm md:text-base text-green-100/80 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
