import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function Checkout() {
  const { items, cartTotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-screen-xl mx-auto flex flex-col items-center">
        <h1 className="font-heading text-3xl mb-4">Your bag is empty.</h1>
        <Button onClick={() => navigate('/')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-screen-xl mx-auto">
      <h1 className="font-heading text-3xl font-medium tracking-tight mb-10 text-center">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-10">
          {/* Mock Form */}
          <section>
            <h2 className="text-xl font-heading mb-6 border-b border-neutral-200 pb-2">1. Shipping</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
                <input type="text" placeholder="Last Name" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
              </div>
              <input type="text" placeholder="Address" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
              <input type="text" placeholder="Apartment, suite, etc." className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
              <div className="grid grid-cols-3 gap-4">
                <input type="text" placeholder="City" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none col-span-1" />
                <input type="text" placeholder="State" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none col-span-1" />
                <input type="text" placeholder="ZIP Code" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none col-span-1" />
              </div>
            </form>
          </section>

          <section>
            <h2 className="text-xl font-heading mb-6 border-b border-neutral-200 pb-2">2. Payment</h2>
            <div className="bg-neutral-50 p-6 border border-neutral-200 space-y-4">
              <input type="text" placeholder="Card Number" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM / YY" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
                <input type="text" placeholder="CVC" className="w-full border border-neutral-300 p-3 text-sm focus:border-neutral-900 outline-none" />
              </div>
            </div>
            <Button size="full" className="mt-8" onClick={(e) => {
                e.preventDefault();
                alert("This is a demo. Checkout flow is simulated.");
            }}>Complete Order</Button>
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5 bg-neutral-50 p-8 sticky top-32 lg:ml-8 border border-neutral-200">
          <h2 className="text-xl font-heading mb-6 border-b border-neutral-200 pb-2">Order Summary</h2>
          <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-16 h-20 bg-neutral-200 flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-sm font-medium leading-tight mb-1">{item.product.name}</h3>
                  <p className="text-xs text-neutral-500 capitalize">{item.selectedColor} • {item.selectedSize} • Qty {item.quantity}</p>
                </div>
                <p className="text-sm font-medium mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm pt-6 border-t border-neutral-200">
            <div className="flex justify-between">
              <span className="text-neutral-500">Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Taxes</span>
              <span>Calculated at next step</span>
            </div>
            <div className="flex justify-between text-base font-medium pt-4 border-t border-neutral-200">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
