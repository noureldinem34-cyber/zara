import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/mockData';
import { useCart } from '../contexts/CartContext';
import { useUI } from '../contexts/UIContext';
import { Button } from '../components/ui/Button';
import { ChevronRight, Plus, Minus, Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Product() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { openCart } = useUI();
  
  const product = productId ? getProductById(productId) : null;
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <p className="mb-4">Product not found.</p>
        <Button onClick={() => navigate('/')}>Return Home</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    if (!selectedColor && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
    
    addToCart(product, quantity, selectedSize, selectedColor || product.colors[0]);
    openCart();
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-screen-2xl mx-auto w-full min-h-screen">
      {/* Breadcrumbs */}
      <div className="flex items-center text-xs uppercase tracking-widest text-neutral-500 mb-8 mt-4">
        <span className="hover:text-neutral-900 cursor-pointer" onClick={() => navigate('/')}>Home</span>
        <ChevronRight className="w-3 h-3 mx-2" />
        <span className="hover:text-neutral-900 cursor-pointer" onClick={() => navigate(`/category/${product.category.toLowerCase()}`)}>
          {product.category}
        </span>
        <ChevronRight className="w-3 h-3 mx-2" />
        <span className="text-neutral-900 truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24">
        {/* Gallery */}
        <div className="flex gap-4 h-[60vh] lg:h-[80vh]">
          {/* Thumbnails (Hidden on mobile) */}
          <div className="hidden md:flex flex-col gap-4 w-20 overflow-y-auto scrollbar-hide py-1">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                className={cn("w-full aspect-[3/4] border-2", activeImage === idx ? "border-neutral-900" : "border-transparent opacity-60 hover:opacity-100")}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          {/* Main Image */}
          <div className="flex-1 relative bg-neutral-50 overflow-hidden">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h1 className="font-heading text-3xl font-medium tracking-tight mb-2">{product.name}</h1>
            <p className="text-lg font-medium">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-neutral-500 text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mb-8">
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-4">Color</h3>
            <div className="flex gap-3">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "px-4 py-2 text-sm border transition-colors",
                    selectedColor === color 
                      ? "border-neutral-900 bg-neutral-900 text-white" 
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-400"
                  )}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs uppercase tracking-widest font-semibold">Size</h3>
              <button className="text-xs text-neutral-500 underline underline-offset-4">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "py-3 text-sm border flex items-center justify-center transition-colors",
                    selectedSize === size
                      ? "border-neutral-900 bg-neutral-900 text-white font-medium"
                      : "border-neutral-200 text-neutral-900 hover:border-neutral-400"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="text-red-500 text-xs mt-2 opacity-0 data-[error=true]:opacity-100 transition-opacity">Please select a size.</p>}
          </div>

          <div className="mt-auto space-y-4">
            <div className="flex gap-4 h-14">
              <div className="flex items-center border border-neutral-200 w-32 px-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-neutral-500 hover:text-neutral-900">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-neutral-500 hover:text-neutral-900">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <Button onClick={handleAddToCart} size="full" className="flex-1">
                Add to Bag
              </Button>
              <button className="w-14 h-14 flex items-center justify-center border border-neutral-200 text-neutral-500 hover:text-red-500 hover:border-red-500 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-neutral-500 space-y-2 pt-6 border-t border-neutral-200">
              <p>Free standard shipping on orders over $200.</p>
              <p>Easy 30-day returns.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
