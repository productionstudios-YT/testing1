import React from 'react';
import { vendors } from '../data/mockData';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    vendorId: number;
    rating: number;
  };
  onAddToCart: (product: any) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const vendor = vendors.find(v => v.id === product.vendorId);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{vendor?.name}</p>
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center mb-2">
          <span className="text-yellow-500">★</span>
          <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-[#1a2332]">${product.price}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-[#ff6b6b] text-white px-4 py-2 rounded-lg hover:bg-[#ff5252] transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
