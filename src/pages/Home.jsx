import { ArrowRight, Gem, Shirt, Sparkles, Sun } from "lucide-react";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import CarouselTestimonials from "../components/common/CarouselTestimonials";
import TrustBadges from "../components/common/TrustBadges";
import ProductList from "../components/products/ProductList";
import { products, testimonials } from "../data/products";

const categories = [
  { name: "T-Shirts", icon: Shirt, color: "from-blue-400 to-indigo-500" },
  { name: "Shirts", icon: Sun, color: "from-amber-400 to-orange-500" },
  { name: "Collection", icon: Sparkles, color: "from-violet-400 to-purple-500" },
  { name: "New Arrivals", icon: Gem, color: "from-rose-400 to-pink-500" }
];

// Custom hook: Intersection Observer for scroll-triggered animations
function useInView(ref, threshold = 0.12) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

export default function Home() {
  const featuredProducts = products
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const heroRef = useRef(null);
  const categoriesRef = useRef(null);
  const featuredRef = useRef(null);
  const featuredInView = useInView(featuredRef, 0.08);

  const heroInView = useInView(heroRef, 0.05);
  const categoriesInView = useInView(categoriesRef, 0.08);

  return (
    <>
      {/* ================================================================
          HERO SECTION — Flipkart-style bold gradient + sweep animation
      ================================================================ */}
      <section
        ref={heroRef}
        className={`relative min-h-[88vh] flex items-center overflow-hidden transition-all duration-700 ${
          heroInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
        style={{
          background:
            "linear-gradient(135deg, #fef9f0 0%, #fff 35%, #f0f4ff 65%, #fdf0ff 100%)",
        }}
      >
        {/* Animated Mesh Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-gradient-to-br from-orange-300/25 to-rose-300/20 rounded-full blur-3xl animate-float" />
          <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-200/20 to-indigo-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute bottom-0 left-1/3 w-[350px] h-[350px] bg-gradient-to-br from-amber-200/15 to-orange-200/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

          {/* Sweep shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 animate-shimmer" style={{ animationDuration: "4s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* ─── Left: Content ─── */}
            <div className={`space-y-8 transition-all duration-900 ${
              heroInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}>
              {/* Hot Badge */}
              <div className="animate-slide-down-soft" style={{ animationDelay: heroInView ? "100ms" : "0ms" }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-100 text-orange-600 font-bold text-xs uppercase tracking-widest">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                  </span>
                  Hot Season Sale Live
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tight">
                <span className={`block text-gray-900 transition-all duration-700 delay-[150ms] ${
                  heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}>
                  Elevate Your
                </span>
                <span className={`block bg-gradient-to-r from-orange-500 via-rose-500 to-orange-400 bg-clip-text text-transparent transition-all duration-700 delay-[250ms] ${
                  heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}>
                  Everyday Style
                </span>
              </h1>

              <p className={`text-lg text-gray-600 max-w-md leading-relaxed transition-all duration-700 delay-[350ms] ${
                heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}>
                Discover premium essentials — from crisp shirts to casual tees —
                sustainably made, beautifully designed.
              </p>

              {/* Stats */}
              <div className={`grid grid-cols-3 gap-5 pt-2 border-t border-gray-200 max-w-md transition-all duration-700 delay-[450ms] ${
                heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}>
                {[
                  { value: "50+", label: "Styles" },
                  { value: "4.8 ★", label: "Rating" },
                  { value: "30d", label: "Returns" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl lg:text-3xl font-extrabold text-gray-900">{s.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons — Flipkart yellow primary style */}
              <div className={`flex flex-col sm:flex-row gap-3.5 pt-2 transition-all duration-700 delay-[550ms] ${
                heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}>
                <Link
                  to="/shop"
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-400"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/new-arrivals"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl border-2 border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-all duration-300 ripple"
                >
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  <span>New Arrivals</span>
                </Link>
              </div>
            </div>

            {/* ─── Right: Image ─── */}
            <div className={`relative transition-all duration-900 delay-[200ms] ${
              heroInView
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 translate-x-12 scale-95"
            }`}>
              {/* Main image with clip-path reveal */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {/* Shimmer sweep on image */}
                <div className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay animate-shimmer" style={{ animationDuration: "3.5s" }} />

                <img
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85"
                  alt="Premium quality fashion from Marketly"
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* In-stock badge */}
                <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-xl animate-bounce-soft">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                    </span>
                    <span className="text-sm font-bold text-gray-900">In Stock</span>
                  </div>
                </div>
              </div>

              {/* Floating badge — right */}
              <div className="absolute -bottom-7 -left-7 hidden lg:block bg-white rounded-2xl shadow-xl p-5 animate-drop-in hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-rose-100 rounded-2xl flex items-center justify-center">
                    <Gem className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-gray-900">Premium</div>
                    <div className="text-xs text-gray-500">Quality Guaranteed</div>
                  </div>
                </div>
              </div>

              {/* Floating discount badge — top left */}
              <div className="absolute top-4 -left-6 hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold shadow-lg animate-spring-in">
                UP TO 40% OFF
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CATEGORIES — Flipkart-style card grid
      ================================================================ */}
      <section ref={categoriesRef} className="py-20 bg-white">
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-800 ${
            categoriesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs">Browse By</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-3 text-gray-900">Shop Categories</h2>
            <p className="text-gray-500 max-w-lg mx-auto text-sm">
              Curated picks designed to level up your wardrobe effortlessly.
            </p>
          </div>

          <div className="stagger-slide grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {categories.map(({ name, icon: Icon, color }, index) => (
              <Link
                key={name}
                to={`/shop?category=${name}`}
                className="group relative overflow-hidden rounded-2xl border-2 border-gray-100 bg-white p-6 lg:p-8 hover:border-orange-200 hover:-translate-y-1.5 transition-all duration-400 ease-out hover-lift-smooth"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: "backwards",
                }}
              >
                {/* Hover background tint */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  <div
                    className={`w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-400`}
                  >
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-extrabold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                    {name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 hidden sm:block">
                    {name === "T-Shirts" && "Classic & everydaywear"}
                    {name === "Shirts" && "Polos & button-downs"}
                    {name === "Collection" && "Premium selections"}
                    {name === "New Arrivals" && "Fresh drops — now live"}
                  </p>
                  <div className="mt-3 text-xs font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                    Shop Now →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          FEATURED PRODUCTS — Flipkart sweep-in section header
      ================================================================ */}
      <section
        ref={featuredRef}
        className={`py-20 transition-all duration-800 ${
          featuredInView
            ? "opacity-100"
            : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(to bottom, #f9fafb, #fff)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Banner */}
          <div className="text-center mb-12 animate-spring-in">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-50 border border-orange-100 mb-5">
              <Sparkles size={14} className="text-orange-500" />
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                Featured Picks
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Popular Picks</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              Top-rated products loved by thousands — grab yours before they're gone.
            </p>
          </div>
          <ProductList products={featuredProducts} />
        </div>
      </section>

      <CarouselTestimonials testimonials={testimonials} />
    </>
  );
}
