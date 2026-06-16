"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About Us", href: "#about" },
    { id: "products", label: "Products", href: "#products" },
    { id: "contact", label: "Contact Us", href: "#contact" },
  ];

  // Track scrolling to add styling to navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer to track active section
  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id));
    
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when section occupies central screen area
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  // Smooth scroll handler
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Update hash in URL
      window.history.pushState(null, "", `#${id}`);
      setActiveSection(id);
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-green-50/50 py-2 md:py-3"
          : "bg-white/90 backdrop-blur-sm py-4 md:py-5 border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Main Header Row */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollToSection(e, "home")}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-700 rounded-full flex items-center justify-center p-[2px] shadow-md transition-transform duration-300 group-hover:scale-105 border border-green-200">
              <Image
                src="/auravive_icon.jpg"
                width={48}
                height={48}
                className="rounded-full object-cover w-full h-full"
                alt="Auravive logo"
              />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold tracking-tight bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent">
                Auravive
              </h1>
              <p className="text-[9px] md:text-[10px] text-gray-500 font-medium">Taste the Goodness of Nature</p>
            </div>
          </a>

          {/* Desktop Navigation (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleScrollToSection(e, item.id)}
                className={`relative font-semibold text-sm transition-colors duration-300 py-1 ${
                  activeSection === item.id
                    ? "text-green-700"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                {item.label}
                {/* Active Indicator Underline */}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-green-600 rounded-full animate-fade-in" />
                )}
              </a>
            ))}
          </div>

          {/* Shop / Action Button */}
          <div>
            <a
              href="#products"
              onClick={(e) => handleScrollToSection(e, "products")}
              className="bg-green-700 text-white hover:bg-green-800 px-4 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-bold transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-green-700/20 hover:-translate-y-0.5 active:translate-y-0"
            >
              Shop Now
            </a>
          </div>
        </div>

        {/* Mobile Scrolling Menu (Visible only on Mobile below md) */}
        <div className="flex md:hidden items-center justify-start mt-3 pt-2.5 border-t border-gray-100 overflow-x-auto no-scrollbar gap-2 scroll-smooth">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleScrollToSection(e, item.id)}
              className={`text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap flex-shrink-0 border ${
                activeSection === item.id
                  ? "bg-green-700 text-white border-green-700 shadow-sm"
                  : "bg-gray-50 text-gray-600 border-gray-100 hover:bg-green-50/50 hover:text-green-700"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
}
