import React from 'react';

interface HeroProps {
  onNavigate: (view: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="relative h-[600px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/6908c67906557158edb54ac5_1762182829786_a29cdeab.webp)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2332]/90 to-[#1a2332]/60"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Multi-Vendor Marketplace
          </h1>
          <p className="text-xl mb-8 text-gray-200">
            Connect with thousands of sellers and discover unique products. Start selling or shopping today.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="bg-[#ff6b6b] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#ff5252] transition-all hover:scale-105"
            >
              Start Selling
            </button>
            <button 
              onClick={() => {
                const productsSection = document.getElementById('products');
                productsSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-[#1a2332] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
