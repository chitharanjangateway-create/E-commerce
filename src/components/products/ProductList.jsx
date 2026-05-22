import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, title, subtitle }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, [products]);

  if (!mounted) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse bg-white rounded-2xl overflow-hidden shadow-sm animate-fade-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="aspect-[4/5] bg-gray-200 animate-shimmer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 animate-shimmer" />
            </div>
            <div className="p-4 lg:p-5 space-y-2.5">
              <div className="h-3 w-16 bg-gray-200 rounded-full animate-shimmer" />
              <div className="h-4 bg-gray-200 rounded-lg animate-shimmer" />
              <div className="h-3 w-1/2 bg-gray-200 rounded animate-shimmer" />
              <div className="h-8 bg-gray-200 rounded-xl mt-3 animate-shimmer" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 animate-scale-in">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.217a.75.75 0 00-.712 1.28l.288.473c.535.88.54 2.062.054 2.87-.505.84-1.477 1.44-2.62 1.44H8.02c-.545 0-.994.197-1.358.569l-.348.277A.75.75 0 016 18.25V19h12v-1.25c0-.303-.054-.598-.159-.87l-.04-.044A.75.75 0 0016 14.03V11c0-.545-.197-.993-.569-1.358l-.277-.348A.75.75 0 0014.5 9.02V8H6c0-.545.197-.993.569-1.358l.348-.278a.75.75 0 00.712-1.28l-.288-.473C6.72 4.131 6.217 3.55 5.712 2.65c-.505-.84-1.477-1.44-2.62-1.44H2.75A.75.75 0 002 3.25v1.75c0 .303.054.598.159.87l.04.044a.75.75 0 00.596.832l-.348.278A.75.75 0 002.25 10.02V11h2.25c.545 0 .994.197 1.358.569l.278.348a.75.75 0 00.832.596l.044-.04A.75.75 0 006 18.25v-1.75c0-.303-.054-.598-.159-.87l-.04-.044a.75.75 0 00-.596-.832l.348-.278a.75.75 0 00.712-1.28l-.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H5c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044.04A.75.75 0 004 3.25v1.5c0 .303.054.598.159.87l.04.044a.75.75 0 00.596.832l-.348.278a.75.75 0 00.712-1.28l.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H8.02c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044-.04A.75.75 0 008 16.5v-1.5c0-.303.054-.598.159-.87l.04-.044a.75.75 0 00.596-.832l-.348-.278a.75.75 0 00-.712-1.28l.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H5c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044-.04A.75.75 0 004 13.5v-1.5c0-.303.054-.598.159-.87l.04-.044a.75.75 0 00.596-.832l-.348-.278a.75.75 0 00-.712-1.28l.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H8.02c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044-.04A.75.75 0 008 9.5v-.75c0-.303-.054-.598-.159-.87l-.04-.044a.75.75 0 00-.596-.832l.348-.278a.75.75 0 00.712-1.28l-.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H5c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044-.04A.75.75 0 004 7.5v-1.5c0-.303.054-.598.159-.87l.04-.044a.75.75 0 00.596-.832l-.348-.278a.75.75 0 00-.712-1.28l.288-.473c.535-.88.54-2.062.054-2.87-.505-.84-1.477-1.44-2.62-1.44H8.02c-.545 0-.994.197-1.358.569l-.278.348a.75.75 0 00-.832.596l-.044-.04A.75.75 0 008 4.5V3c0-.303-.054-.598-.159-.87l-.04-.044a.75.75 0 00-.832-.596l-.278.348A.75.75 0 005.712 2.65c-.505-.84-1.477-1.44-2.62-1.44z" />
          </svg>
        </div>
        <p className="text-gray-600">No products match your filters.</p>
      </div>
    );
  }

  return (
    <div>
      {(title || subtitle) && (
        <div className="text-center mb-10 animate-fade-in-up">
          {title && <h2 className="text-3xl font-bold text-gray-900 mb-3">{title}</h2>}
          {subtitle && <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
      )}
      <div className="stagger-slide grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  );
}
