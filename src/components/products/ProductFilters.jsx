import { Search, X, SlidersHorizontal } from "lucide-react";
import React from "react";
import { categories, colors, sizes } from "../../data/products";

export default function ProductFilters({ filters, onChange, resultCount }) {
  const updateFilter = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onChange({
      query: "",
      category: "All",
      color: "All",
      size: "All",
      maxPrice: 180,
      sortBy: "featured"
    });
  };

  const hasActiveFilters =
    filters.category !== "All" ||
    filters.color !== "All" ||
    filters.size !== "All" ||
    filters.maxPrice < 180 ||
    filters.query;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gray-500" />
          <span className="font-semibold text-gray-900">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
          >
            <X size={14} />
            Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="search"
            placeholder="Find products..."
            value={filters.query}
            onChange={(e) => updateFilter("query", e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-sm"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter("category", cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                filters.category === cat
                  ? "bg-primary-500 text-white border-primary-500 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-primary-400 hover:text-primary-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Color</label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => updateFilter("color", color)}
              className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                filters.color === color
                  ? "bg-gray-900 text-white border-gray-900 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
              }`}
            >
              <span className="flex items-center gap-2">
                {color}
                {filters.color === color && <X size={14} />}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Size</label>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => updateFilter("size", size)}
              className={`w-12 h-10 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                filters.size === size
                  ? "bg-primary-500 text-white border-primary-500 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:border-primary-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-semibold text-gray-700">Max Price</label>
          <span className="text-sm font-bold text-primary-600">${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="50"
          max="180"
          step="5"
          value={filters.maxPrice}
          onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>$50</span>
          <span>$180</span>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Sort by</label>
        <select
          value={filters.sortBy}
          onChange={(e) => updateFilter("sortBy", e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-sm font-medium"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Result Count */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="font-bold text-gray-900">{resultCount}</span> product{resultCount !== 1 ? "s" : ""} found
        </p>
      </div>
    </div>
  );
}
