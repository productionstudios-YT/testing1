import React, { useState } from 'react';

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Sales', value: '$12,450', change: '+12.5%', color: 'text-[#51cf66]' },
    { label: 'Orders', value: '248', change: '+8.2%', color: 'text-[#51cf66]' },
    { label: 'Products', value: '45', change: '+3', color: 'text-blue-500' },
    { label: 'Avg. Rating', value: '4.8', change: '+0.2', color: 'text-yellow-500' }
  ];

  const orders = [
    { id: '#ORD-001', customer: 'John Doe', product: 'Wireless Headphones', amount: 299, status: 'Pending' },
    { id: '#ORD-002', customer: 'Jane Smith', product: 'Bluetooth Earbuds', amount: 199, status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', product: 'Studio Headset', amount: 349, status: 'Shipped' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Vendor Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
            <p className={`text-sm ${stat.color}`}>{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md">
        <div className="border-b">
          <div className="flex gap-4 px-6">
            {['overview', 'orders', 'products', 'settings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 capitalize ${activeTab === tab ? 'border-b-2 border-[#ff6b6b] text-[#ff6b6b]' : 'text-gray-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'orders' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b">
                    <th className="pb-3 font-semibold">Order ID</th>
                    <th className="pb-3 font-semibold">Customer</th>
                    <th className="pb-3 font-semibold">Product</th>
                    <th className="pb-3 font-semibold">Amount</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="border-b">
                      <td className="py-4">{order.id}</td>
                      <td className="py-4">{order.customer}</td>
                      <td className="py-4">{order.product}</td>
                      <td className="py-4">${order.amount}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'overview' && (
            <div>
              <h3 className="text-xl font-semibold mb-4">Sales Overview</h3>
              <p className="text-gray-600">Your store performance and analytics will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
