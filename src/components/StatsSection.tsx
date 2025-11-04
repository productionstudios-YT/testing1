import React from 'react';

export default function StatsSection() {
  const stats = [
    { value: '10,000+', label: 'Active Vendors' },
    { value: '500K+', label: 'Products Listed' },
    { value: '2M+', label: 'Happy Customers' },
    { value: '$50M+', label: 'Total Sales' }
  ];

  return (
    <div className="bg-[#1a2332] py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#ff6b6b] mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
