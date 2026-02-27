import React from "react";
import CategorySection from "./CategorySection";

const HomeCategory = () => {
  return (
    <section className="px-5 lg:px-20 py-20 bg-white">
      <div className="space-y-16">
        {/* Main Heading */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tighter uppercase">
            Shop By <span className="text-green-600 italic">Category</span>
          </h1>
          <p className="text-gray-400 font-medium tracking-widest uppercase text-sm">
            Explore our curated selection across Men, Women & Home
          </p>
          <div className="h-1 w-32 bg-green-600 mx-auto rounded-full"></div>
        </div>

        {/* Hierarchical Category Sections */}
        <CategorySection />
      </div>
    </section>
  );
};

export default HomeCategory;
