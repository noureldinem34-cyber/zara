import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { getProductsByCategory, products } from '../data/mockData';

export default function Category() {
  const { categoryId } = useParams();
  const [sortBy, setSortBy] = useState('Newest');
  
  const categoryProducts = categoryId 
    ? getProductsByCategory(categoryId)
    : products; // Fallback to all if undefined

  const categoryName = categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : 'Collection';

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-screen-2xl mx-auto w-full min-h-screen">
      {/* Category Header */}
      <div className="mb-12">
        <h1 className="font-heading text-4xl md:text-5xl font-medium tracking-tight mb-4">{categoryName}</h1>
        <p className="text-neutral-500 max-w-2xl text-sm">
          Discover our latest {categoryId} collection. Featuring premium fabrics, contemporary silhouettes, and timeless designs tailored for the modern wardrobe.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-4 border-y border-neutral-200 mb-8 gap-4">
        <div className="flex gap-6">
          <button className="flex items-center text-xs uppercase tracking-widest font-medium hover:text-neutral-500">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <div className="hidden md:flex gap-4 text-sm text-neutral-500">
            <button className="hover:text-neutral-900">Coats</button>
            <button className="hover:text-neutral-900">Dresses</button>
            <button className="hover:text-neutral-900">Knitwear</button>
          </div>
        </div>
        <div className="flex items-center text-xs uppercase tracking-widest font-medium">
          <span className="text-neutral-500 mr-2">Sort By</span>
          <button className="flex items-center hover:text-neutral-500">
            {sortBy} <ChevronDown className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-x-6 md:gap-y-12">
        {categoryProducts.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className="group cursor-pointer">
            <div className="relative aspect-[3/4] bg-neutral-100 mb-4 overflow-hidden">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              {product.images[1] && (
                <img 
                  src={product.images[1]} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
              {product.isNewArrival && (
                <div className="absolute top-4 left-4 bg-white px-2 py-1 text-[10px] uppercase tracking-widest font-medium">
                  New
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm font-medium mb-1 truncate">{product.name}</h3>
              <p className="text-sm text-neutral-500">${product.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>

      {categoryProducts.length === 0 && (
        <div className="text-center py-20 text-neutral-500">
          No products found in this category.
        </div>
      )}
    </div>
  );
}
