import React from 'react';
import { vendors, products } from '../data/mockData';
import ProductCard from './ProductCard';

interface VendorStorefrontProps {
  vendorId: number;
  onBack: () => void;
  onAddToCart: (product: any) => void;
}

export default function VendorStorefront({ vendorId, onBack, onAddToCart }: VendorStorefrontProps) {
  const vendor = vendors.find(v => v.id === vendorId);
  const vendorProducts = products.filter(p => p.vendorId === vendorId);

  if (!vendor) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3e50] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button onClick={onBack} className="text-white mb-6 hover:underline">← Back to Marketplace</button>
          <div className="flex items-center gap-6">
            <img src={vendor.image} alt={vendor.name} className="w-32 h-32 rounded-full object-cover border-4 border-white" />
            <div>
              <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{vendor.name}</h1>
              <div className="flex items-center gap-4 text-gray-200">
                <span>★ {vendor.rating} Rating</span>
                <span>•</span>
                <span>{vendor.products} Products</span>
                <span>•</span>
                <span>{vendor.sales} Sales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Products from {vendor.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {vendorProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </div>
  );
}
