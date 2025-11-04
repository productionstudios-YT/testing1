import React from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (view: string) => void;
  currentView: string;
}

export default function Header({ cartCount, onCartClick, onNavigate, currentView }: HeaderProps) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 
            onClick={() => onNavigate('home')}
            className="text-2xl font-bold text-[#1a2332] cursor-pointer"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            VendorHub
          </h1>
          
          <nav className="hidden md:flex gap-6">
            <button onClick={() => onNavigate('home')} className={`${currentView === 'home' ? 'text-[#ff6b6b]' : 'text-gray-600'} hover:text-[#ff6b6b]`}>Shop</button>
            <button onClick={() => onNavigate('vendors')} className={`${currentView === 'vendors' ? 'text-[#ff6b6b]' : 'text-gray-600'} hover:text-[#ff6b6b]`}>Vendors</button>
            <button onClick={() => onNavigate('dashboard')} className={`${currentView === 'dashboard' ? 'text-[#ff6b6b]' : 'text-gray-600'} hover:text-[#ff6b6b]`}>Seller Dashboard</button>
            <button onClick={() => onNavigate('admin')} className={`${currentView === 'admin' ? 'text-[#ff6b6b]' : 'text-gray-600'} hover:text-[#ff6b6b]`}>Admin</button>
          </nav>
          
          <div className="flex items-center gap-4">
            <button onClick={onCartClick} className="relative">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ff6b6b] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="bg-[#ff6b6b] text-white px-4 py-2 rounded-lg hover:bg-[#ff5252] transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
