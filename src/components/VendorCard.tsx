import React from 'react';

interface VendorCardProps {
  vendor: {
    id: number;
    name: string;
    image: string;
    rating: number;
    products: number;
    sales: number;
  };
  onViewStore: (vendorId: number) => void;
}

export default function VendorCard({ vendor, onViewStore }: VendorCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-[#1a2332] to-[#2d3e50]">
        <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{vendor.name}</h3>
        <div className="flex items-center mb-3">
          <span className="text-yellow-500">★</span>
          <span className="text-sm text-gray-600 ml-1">{vendor.rating} Rating</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span>{vendor.products} Products</span>
          <span>{vendor.sales} Sales</span>
        </div>
        <button
          onClick={() => onViewStore(vendor.id)}
          className="w-full bg-[#1a2332] text-white py-2 rounded-lg hover:bg-[#2d3e50] transition-colors"
        >
          Visit Store
        </button>
      </div>
    </div>
  );
}
