import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductFilters from "../components/products/ProductFilters";
import ProductList from "../components/products/ProductList";
import { categories, colors, sizes, products } from "../data/products";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    query: "",
    category: "All",
    color: "All",
    size: "All",
    maxPrice: 180,
    sortBy: "featured"
  });

  useEffect(() => {
    const category = searchParams.get("category");
    if (category && categories.includes(category)) {
      setFilters((current) => ({ ...current, category }));
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return products
      .filter((product) => {
        const matchesQuery = product.name.toLowerCase().includes(query);
        const matchesCategory = filters.category === "All" || product.category === filters.category;
        const matchesColor = filters.color === "All" || product.colors.includes(filters.color);
        const matchesSize = filters.size === "All" || product.sizes.includes(filters.size);
        const matchesPrice = product.price <= filters.maxPrice;
        return matchesQuery && matchesCategory && matchesColor && matchesSize && matchesPrice;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case "price-low": return a.price - b.price;
          case "price-high": return b.price - a.price;
          case "rating": return b.rating - a.rating;
          default: return a.id - b.id;
        }
      });
  }, [filters]);

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10 lg:mb-12 animate-fadeIn">
          <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Our Collection</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Shop All Products
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Discover our complete range of premium essentials. Filter by category, color, size, and price to find your perfect fit.
          </p>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
          </p>

          {/* Mobile Filter Toggle */}
          <button className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters
          </button>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </h3>
                <ProductFilters filters={filters} onChange={setFilters} resultCount={filteredProducts.length} />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            <ProductList products={filteredProducts} />
          </main>
        </div>
      </div>
    </section>
  );
}
