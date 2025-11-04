import React from 'react';
import VendorCard from './VendorCard';
import { vendors } from '../data/mockData';

interface VendorSectionProps {
  onViewStore: (vendorId: number) => void;
}

export default function VendorSection({ onViewStore }: VendorSectionProps) {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Featured Vendors</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover trusted sellers offering quality products across various categories
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendors.map(vendor => (
            <VendorCard key={vendor.id} vendor={vendor} onViewStore={onViewStore} />
          ))}
        </div>
      </div>
    </div>
  );
}
