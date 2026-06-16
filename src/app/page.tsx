import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProductSection from "@/components/ProductSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AOSWrapper from "@/components/AOSWrapper";

export default function Home() {
  return (
    <AOSWrapper>
      <div className="min-h-screen flex flex-col bg-white text-gray-900 scroll-smooth">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <ProductSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </AOSWrapper>
  );
}

