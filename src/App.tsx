import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CategoryView } from './components/CategoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { AccountView } from './components/AccountView';
import { AdminView } from './components/AdminView';

// Store Inner App to access context
const StoreApp: React.FC = () => {
  const { currentView } = useStore();

  // Scroll to top on every view transition for smooth professional UX
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <div id="vera-root-container" className="min-h-screen flex flex-col bg-[#faf9fb] selection:bg-[#2c1b47] selection:text-[#c3a875]">
      {/* Editorial Sticky Header */}
      <Header />

      {/* Main Dynamic Viewport */}
      <main className="flex-grow pt-[80px]"> {/* Height of fixed header to prevent clipping */}
        {currentView === 'home' && <HomeView />}
        {currentView === 'shop' && <CategoryView />}
        {currentView === 'product' && <ProductDetailView />}
        {currentView === 'cart' && <CartView />}
        {currentView === 'checkout' && <CheckoutView />}
        {currentView === 'account' && <AccountView />}
        {currentView === 'admin' && <AdminView />}
      </main>

      {/* Handcrafted Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StoreApp />
    </StoreProvider>
  );
}
