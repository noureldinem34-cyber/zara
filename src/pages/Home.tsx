import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/mockData';
import { Button } from '../components/ui/Button';

export default function Home() {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Collection" 
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            SPRING/SUMMER '26
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/category/women">
              <span className="inline-flex px-8 py-3 bg-white text-neutral-900 border border-transparent hover:bg-neutral-100 transition-colors uppercase tracking-widest text-sm font-medium">
                Shop Women
              </span>
            </Link>
            <Link to="/category/men">
              <span className="inline-flex px-8 py-3 bg-transparent text-white border border-white hover:bg-white hover:text-neutral-900 transition-colors uppercase tracking-widest text-sm font-medium">
                Shop Men
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trending Categories */}
      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">
          <Link to="/category/women" className="relative group overflow-hidden bg-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200" 
              alt="Women" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h2 className="text-white text-3xl font-heading font-medium tracking-wide mb-2">Women</h2>
              <span className="text-white text-sm uppercase tracking-widest flex items-center group-hover:underline underline-offset-4">
                Discover <ArrowRight className="ml-2 w-4 h-4" />
              </span>
            </div>
          </Link>
          <div className="grid grid-rows-2 gap-4">
            <Link to="/category/men" className="relative group overflow-hidden bg-neutral-100">
              <img 
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=1200" 
                alt="Men" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-8 left-8">
                <h2 className="text-white text-3xl font-heading font-medium tracking-wide mb-2">Men</h2>
                <span className="text-white text-sm uppercase tracking-widest flex items-center group-hover:underline underline-offset-4">
                  Discover <ArrowRight className="ml-2 w-4 h-4" />
                </span>
              </div>
            </Link>
            <Link to="/category/accessories" className="relative group overflow-hidden bg-neutral-100">
              <img 
                src="https://images.unsplash.com/photo-1572196284554-4e321b0e7e0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Accessories" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-8 left-8">
                <h2 className="text-white text-3xl font-heading font-medium tracking-wide mb-2">Accessories</h2>
                <span className="text-white text-sm uppercase tracking-widest flex items-center group-hover:underline underline-offset-4">
                  Discover <ArrowRight className="ml-2 w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 md:px-8 max-w-screen-2xl mx-auto w-full">
        <div className="flex justify-between items-end mb-10">
          <h2 className="font-heading text-3xl font-medium tracking-tight">Best Sellers</h2>
          <Link to="/category/women" className="hidden sm:flex text-sm uppercase tracking-widest font-medium border-b border-neutral-900 pb-1 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-x-6 md:gap-y-12">
          {bestSellers.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group cursor-pointer">
              <div className="relative aspect-[3/4] bg-neutral-100 mb-4 overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <img 
                  src={product.images[1]} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-sm font-medium mb-1 truncate">{product.name}</h3>
                <p className="text-sm text-neutral-500">${product.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" size="full">View All Best Sellers</Button>
        </div>
      </section>

      {/* Editorial Campaign */}
      <section className="py-20 w-full">
        <div className="relative h-[80vh] w-full">
          <img 
            src="https://images.unsplash.com/photo-1550614000-4b95d4ebf0b0?auto=format&fit=crop&q=80&w=2000" 
            alt="Editorial" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-4">
            <div className="text-center text-white max-w-2xl">
              <h2 className="font-heading text-5xl md:text-6xl font-medium mb-6">The New Modesty</h2>
              <p className="text-lg md:text-xl font-light mb-8 opacity-90">
                Explore a collection defined by elongated silhouettes, neutral tones, and uncompromising quality.
              </p>
              <Link to="/category/women">
                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-neutral-900">
                  Read the Editorial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
