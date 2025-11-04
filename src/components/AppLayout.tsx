import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import ProductGrid from './ProductGrid';
import VendorSection from './VendorSection';
import VendorDashboard from './VendorDashboard';
import AdminPanel from './AdminPanel';
import ShoppingCart from './ShoppingCart';
import Footer from './Footer';
import VendorStorefront from './VendorStorefront';
import FeaturesSection from './FeaturesSection';
import StatsSection from './StatsSection';

export default function AppLayout() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedVendorId, setSelectedVendorId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: any) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      setCartItems(cartItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleViewStore = (vendorId: number) => {
    setSelectedVendorId(vendorId);
    setCurrentView('storefront');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={setCurrentView}
        currentView={currentView}
      />
      
      {currentView === 'home' && (
        <>
          <Hero onNavigate={setCurrentView} />
          <StatsSection />
          <ProductGrid onAddToCart={handleAddToCart} />
          <FeaturesSection />
          <VendorSection onViewStore={handleViewStore} />
        </>
      )}
      
      {currentView === 'vendors' && (
        <VendorSection onViewStore={handleViewStore} />
      )}
      
      {currentView === 'storefront' && selectedVendorId && (
        <VendorStorefront 
          vendorId={selectedVendorId} 
          onBack={() => setCurrentView('home')}
          onAddToCart={handleAddToCart}
        />
      )}
      
      {currentView === 'dashboard' && <VendorDashboard />}
      
      {currentView === 'admin' && <AdminPanel />}
      
      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={(id, qty) => setCartItems(cartItems.map(item => item.id === id ? {...item, quantity: qty} : item))}
        onRemove={(id) => setCartItems(cartItems.filter(item => item.id !== id))}
      />
      
      <Footer />
    </div>
  );
}
