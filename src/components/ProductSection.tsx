"use client";

import { useState } from "react";
import Image from "next/image";
import { products, categories, Product } from "@/data/products";

export default function ProductSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("featured");
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [selectedProductImageIdx, setSelectedProductImageIdx] = useState(0);

  // Filter products by category
  const filteredProducts = products.filter((product) => {
    return selectedCategory === "All Products" || product.category === selectedCategory;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0; // Default Featured
    }
  });

  const openProductDetail = (product: Product) => {
    setActiveModalProduct(product);
    setSelectedProductImageIdx(0); // Reset image index
  };

  const closeProductDetail = () => {
    setActiveModalProduct(null);
  };

  return (
    <section id="products" className="py-24 bg-green-50/20 scroll-mt-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
          <span className="text-sm font-bold text-green-700 uppercase tracking-widest block mb-3">
            Our Collection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight font-outfit">
            Popular Natural Health Products
          </h2>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
          <p className="text-gray-600 mt-4 text-base sm:text-lg">
            Formulated from leaf to life, carrying the wholesome power of natural ingredients.
          </p>
        </div>

        {/* Filters and Sorting Bar */}
        <div 
          data-aos="fade-up"
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 bg-white p-6 rounded-2xl shadow-md border border-green-50"
        >
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-green-700 text-white shadow-md shadow-green-700/15 scale-102"
                    : "bg-gray-50 text-gray-600 border border-gray-100 hover:bg-green-50/50 hover:text-green-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sorting drop-down */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0">
            <span className="text-gray-700 font-semibold text-sm whitespace-nowrap">
              Sort Products:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-600 text-gray-700 cursor-pointer"
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map((product, idx) => (
            <div
              key={product.id}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-100/50 transition-all duration-300 flex flex-col group overflow-hidden h-full"
            >
              {/* Image Section */}
              <div className="relative aspect-square bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  width={280}
                  height={280}
                  className="object-contain max-h-[200px] w-auto h-auto transition-transform duration-500 group-hover:scale-108"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-5 right-5 bg-red-500 text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow z-10 tracking-wider">
                    {product.discount}% OFF
                  </div>
                )}

                {/* Tag for category */}
                <div className="absolute bottom-4 left-5 bg-green-50 border border-green-100/50 text-green-700 text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-md uppercase z-10">
                  {product.category}
                </div>
              </div>

              {/* Info Section */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                {/* Rating summary */}
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? "fill-current" : "text-gray-300 fill-none stroke-current"
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-500">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                  {product.name}
                </h3>

                {/* Product tagline */}
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {product.tagline}
                </p>

                {/* Net weight info */}
                <div className="text-xs text-gray-400 mb-4 font-medium">
                  Net Weight: <span className="text-gray-600 font-semibold">{product.netWeight}</span>
                </div>

                {/* Features (limit to 3) */}
                <ul className="space-y-2 mb-6">
                  {product.benefits.slice(0, 3).map((benefit, bidx) => (
                    <li key={bidx} className="flex items-start text-xs text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 mt-1.5 flex-shrink-0" />
                      <span className="line-clamp-1">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Price and Details button */}
                <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-green-700">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={() => openProductDetail(product)}
                    className="bg-green-700 hover:bg-green-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 shadow-md group-hover:shadow-lg shadow-green-700/10"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
            <span className="text-4xl">🍃</span>
            <p className="text-gray-500 font-semibold text-lg mt-4">No products found in this category.</p>
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          {/* Modal Container */}
          <div 
            className="relative bg-white w-full max-w-5xl h-[88vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-green-50 animate-[slide-up_0.4s_ease-out-quad]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeProductDetail}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-600 hover:text-red-500 hover:scale-105 active:scale-95 transition-all focus:outline-none"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Side: Images & Gallery */}
            <div className="md:w-1/2 bg-slate-50 flex flex-col p-6 sm:p-8 justify-between border-b md:border-b-0 md:border-r border-gray-100">
              <div className="flex-1 flex items-center justify-center p-4 min-h-[240px] md:min-h-0">
                <Image
                  src={activeModalProduct.images[selectedProductImageIdx]}
                  alt={activeModalProduct.name}
                  width={340}
                  height={340}
                  className="object-contain max-h-[300px] w-auto h-auto drop-shadow-md animate-fade-in"
                />
              </div>

              {/* Gallery thumbnails */}
              <div className="flex gap-3 justify-center mt-4">
                {activeModalProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedProductImageIdx(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 bg-white p-1.5 transition-all ${
                      selectedProductImageIdx === idx
                        ? "border-green-600 scale-105 shadow-md"
                        : "border-gray-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${activeModalProduct.name} view ${idx + 1}`}
                      width={64}
                      height={64}
                      className="object-contain w-full h-full"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Scrollable Details */}
            <div className="md:w-1/2 flex-1 overflow-y-auto p-6 sm:p-8">
              {/* Category & Badge */}
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-bold text-green-700 tracking-widest uppercase bg-green-50 px-2.5 py-1 rounded">
                  {activeModalProduct.category}
                </span>
                {activeModalProduct.discount > 0 && (
                  <span className="bg-red-500 text-white font-extrabold text-xs px-2.5 py-1 rounded-full">
                    {activeModalProduct.discount}% OFF SPECIAL
                  </span>
                )}
              </div>

              {/* Product Name */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 font-outfit">
                {activeModalProduct.name}
              </h3>

              {/* Tagline */}
              <p className="text-emerald-800 text-sm sm:text-base font-medium mb-4 italic">
                "{activeModalProduct.tagline}"
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(activeModalProduct.rating) ? "fill-current" : "text-gray-200 fill-none stroke-current"
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-500">
                  {activeModalProduct.rating} ({activeModalProduct.reviews} reviews)
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-xs font-semibold text-gray-500">
                  Net Weight: {activeModalProduct.netWeight}
                </span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{activeModalProduct.description}</p>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mb-8 bg-green-50/50 p-4 rounded-2xl border border-green-50">
                <span className="text-3xl font-extrabold text-green-700">₹{activeModalProduct.price}</span>
                {activeModalProduct.originalPrice > activeModalProduct.price && (
                  <span className="text-base text-gray-400 line-through">₹{activeModalProduct.originalPrice}</span>
                )}
                <span className="text-xs text-green-600 font-bold ml-auto bg-green-100/60 px-2.5 py-1 rounded">
                  In Stock & Ready
                </span>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Key Features</h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProduct.features.map((feat, fidx) => (
                    <span
                      key={fidx}
                      className="text-xs bg-gray-100 hover:bg-green-50 hover:text-green-700 text-gray-600 font-semibold px-3 py-1.5 rounded-lg border border-gray-200 transition-colors"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Health Benefits</h4>
                <ul className="space-y-2">
                  {activeModalProduct.benefits.map((benefit, bidx) => (
                    <li key={bidx} className="flex items-start text-sm text-gray-600">
                      <span className="w-2 h-2 rounded-full bg-green-600 mr-3 mt-1.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Ingredients & Benefits</h4>
                <div className="space-y-2 border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  {activeModalProduct.ingredients.map((ing, iidx) => (
                    <div
                      key={iidx}
                      className="p-3 text-sm flex flex-col sm:flex-row gap-1 sm:gap-4 justify-between border-b last:border-b-0 border-gray-100"
                    >
                      <span className="font-bold text-gray-800 sm:w-1/3">{ing.name}</span>
                      <span className="text-gray-600 sm:w-2/3">{ing.benefits}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage Instructions */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Suggested Usage</h4>
                <p className="text-gray-600 text-sm leading-relaxed bg-amber-50/40 p-4 rounded-xl border border-amber-100/40">
                  {activeModalProduct.usage}
                </p>
              </div>

              {/* Nutritional Information */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Nutritional Facts</h4>
                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="bg-gray-100 px-4 py-2 text-xs font-bold text-gray-700">
                    Serving Size: {activeModalProduct.nutritionalInfo.servingSize}
                  </div>
                  <div className="divide-y divide-gray-100 text-sm">
                    <div className="flex justify-between px-4 py-2 font-bold text-gray-800">
                      <span>Calories</span>
                      <span>{activeModalProduct.nutritionalInfo.calories}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span>Protein</span>
                      <span>{activeModalProduct.nutritionalInfo.protein}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span>Carbohydrates</span>
                      <span>{activeModalProduct.nutritionalInfo.carbohydrates}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span>Fat</span>
                      <span>{activeModalProduct.nutritionalInfo.fat}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2">
                      <span>Dietary Fiber</span>
                      <span>{activeModalProduct.nutritionalInfo.fiber}</span>
                    </div>
                    {/* Add extra fields if exists */}
                    {activeModalProduct.nutritionalInfo.iron && (
                      <div className="flex justify-between px-4 py-2">
                        <span>Iron</span>
                        <span>{activeModalProduct.nutritionalInfo.iron}</span>
                      </div>
                    )}
                    {activeModalProduct.nutritionalInfo.calcium && (
                      <div className="flex justify-between px-4 py-2">
                        <span>Calcium</span>
                        <span>{activeModalProduct.nutritionalInfo.calcium}</span>
                      </div>
                    )}
                    {activeModalProduct.nutritionalInfo.vitaminA && (
                      <div className="flex justify-between px-4 py-2">
                        <span>Vitamin A</span>
                        <span>{activeModalProduct.nutritionalInfo.vitaminA}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={closeProductDetail}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors"
                >
                  Add to Cart / Buy Now
                </button>
                <button
                  onClick={closeProductDetail}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-3.5 rounded-xl border border-gray-200 transition-colors"
                >
                  Back to List
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
