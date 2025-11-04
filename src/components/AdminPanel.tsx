import React, { useState } from 'react';
import { vendors } from '../data/mockData';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('vendors');
  const [vendorStatuses, setVendorStatuses] = useState<{[key: number]: string}>({});

  const approveVendor = (id: number) => {
    setVendorStatuses({...vendorStatuses, [id]: 'approved'});
  };

  const rejectVendor = (id: number) => {
    setVendorStatuses({...vendorStatuses, [id]: 'rejected'});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Panel</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Vendors</p>
          <p className="text-3xl font-bold text-gray-800">{vendors.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Platform Revenue</p>
          <p className="text-3xl font-bold text-gray-800">$45,230</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total Orders</p>
          <p className="text-3xl font-bold text-gray-800">1,248</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Commission Rate</p>
          <p className="text-3xl font-bold text-gray-800">15%</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md">
        <div className="border-b">
          <div className="flex gap-4 px-6">
            {['vendors', 'orders', 'disputes', 'settings'].map(tab => (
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
          {activeTab === 'vendors' && (
            <div className="space-y-4">
              {vendors.map(vendor => (
                <div key={vendor.id} className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center gap-4">
                    <img src={vendor.image} alt={vendor.name} className="w-16 h-16 rounded-full object-cover" />
                    <div>
                      <h3 className="font-semibold text-gray-800">{vendor.name}</h3>
                      <p className="text-sm text-gray-600">{vendor.products} products • {vendor.sales} sales</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {vendorStatuses[vendor.id] === 'approved' ? (
                      <span className="px-4 py-2 bg-green-100 text-green-800 rounded-lg">Approved</span>
                    ) : vendorStatuses[vendor.id] === 'rejected' ? (
                      <span className="px-4 py-2 bg-red-100 text-red-800 rounded-lg">Rejected</span>
                    ) : (
                      <>
                        <button onClick={() => approveVendor(vendor.id)} className="px-4 py-2 bg-[#51cf66] text-white rounded-lg hover:bg-green-600">
                          Approve
                        </button>
                        <button onClick={() => rejectVendor(vendor.id)} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
