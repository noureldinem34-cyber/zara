import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-neutral-50 pt-20 pb-10 border-t border-neutral-200">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h4 className="text-xs tracking-widest uppercase font-semibold">Help</h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Shop at Aura.com</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Product</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Payment</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Shipping</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Exchanges and Returns</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Stores and Company</Link></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs tracking-widest uppercase font-semibold">Company</h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Sustainability</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Join Life</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Work with Us</Link></li>
              <li><Link to="#" className="hover:text-neutral-900 transition-colors">Press</Link></li>
            </ul>
          </div>
          
          <div className="space-y-6 lg:col-span-2">
            <h4 className="text-xs tracking-widest uppercase font-semibold">Join Our Newsletter</h4>
            <p className="text-sm text-neutral-500 max-w-sm">
              Subscribe to receive exclusive updates, early access to collections, and fashion insights.
            </p>
            <form className="flex mt-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="flex-1 bg-transparent border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
                required
              />
              <button type="submit" className="text-xs uppercase tracking-widest font-semibold ml-4 border-b border-transparent hover:border-neutral-900 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <Link to="#" className="hover:text-neutral-900 transition-colors">Instagram</Link>
            <Link to="#" className="hover:text-neutral-900 transition-colors">Facebook</Link>
            <Link to="#" className="hover:text-neutral-900 transition-colors">Twitter</Link>
            <Link to="#" className="hover:text-neutral-900 transition-colors">Pinterest</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} AURA FASHION. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
