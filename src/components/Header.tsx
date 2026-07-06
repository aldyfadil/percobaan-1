import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Heart, Search, User, Menu, X, SlidersHorizontal, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { navigateTo, currentView, cart, wishlist, currentUser } = useStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Search filter trigger
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('shop', { query: searchQuery });
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#ECE8EC] backdrop-blur-md bg-white/95">
        {/* Top Announcement Bar */}
        <div className="bg-[#2c1b47] text-white text-[10px] uppercase tracking-[0.2em] py-2 px-4 text-center font-medium font-sans">
          Arsip Edisi Musim Gugur: Nikmati Layanan Pengiriman Express Gratis Seluruh Indonesia
        </div>

        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button 
            id="hdr-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-[#2c1b47] hover:opacity-70 transition-opacity"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Navigation Links - Editorial Zara/Aesop Style */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-medium uppercase tracking-[0.15em] text-[#1a102d]">
            <button 
              id="hdr-nav-home"
              onClick={() => navigateTo('home')}
              className={`hover:text-brand transition-colors relative py-1 ${currentView === 'home' ? 'text-brand' : ''}`}
            >
              Beranda
              {currentView === 'home' && (
                <motion.span layoutId="activeHeaderDot" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand" />
              )}
            </button>
            <button 
              id="hdr-nav-shop"
              onClick={() => navigateTo('shop')}
              className={`hover:text-brand transition-colors relative py-1 ${currentView === 'shop' ? 'text-brand' : ''}`}
            >
              Koleksi
              {currentView === 'shop' && (
                <motion.span layoutId="activeHeaderDot" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand" />
              )}
            </button>
            <button 
              id="hdr-nav-story"
              onClick={() => navigateTo('home', { scrollTo: 'story' })}
              className="hover:text-brand transition-colors py-1"
            >
              Filosofi
            </button>
            <button 
              id="hdr-nav-faq"
              onClick={() => navigateTo('home', { scrollTo: 'faq' })}
              className="hover:text-brand transition-colors py-1"
            >
              Bantuan
            </button>
          </nav>

          {/* Brand Logo - Centered physically for luxury symmetry */}
          <div className="flex-1 md:flex-initial text-center md:text-left">
            <button 
              id="hdr-logo-btn"
              onClick={() => navigateTo('home')}
              className="text-xl font-bold tracking-[0.25em] text-[#2c1b47] uppercase font-sans py-1 hover:opacity-80 transition-opacity"
            >
              VÉRA
            </button>
          </div>

          {/* Icon Operations */}
          <div className="flex items-center space-x-5 text-[#2c1b47]">
            {/* Admin Shortcuts Badge (Highly interactive) */}
            <button
              id="hdr-admin-btn"
              onClick={() => navigateTo('admin')}
              className={`p-2 hover:bg-[#faf9fb] rounded-full transition-colors flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] font-semibold border ${currentView === 'admin' ? 'bg-[#2c1b47]/10 border-[#2c1b47]/20 text-[#2c1b47]' : 'border-transparent text-gray-500 hover:text-[#2c1b47]'}`}
              title="Dashboard Admin"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden lg:inline text-[10px]">Admin</span>
            </button>

            {/* Search Trigger */}
            <button 
              id="hdr-search-btn"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-[#faf9fb] rounded-full transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Wishlist Link */}
            <button 
              id="hdr-wishlist-btn"
              onClick={() => navigateTo('account', { tab: 'wishlist' })}
              className="p-2 hover:bg-[#faf9fb] rounded-full transition-colors relative"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand" />
              )}
            </button>

            {/* Shopping Bag Icon with elegant count badge */}
            <button 
              id="hdr-cart-btn"
              onClick={() => navigateTo('cart')}
              className="p-2 hover:bg-[#faf9fb] rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#2c1b47] text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account / Login */}
            <button 
              id="hdr-user-btn"
              onClick={() => navigateTo('account')}
              className="p-2 hover:bg-[#faf9fb] rounded-full transition-colors flex items-center gap-1"
            >
              <User className="w-[18px] h-[18px]" />
              {currentUser && (
                <span className="hidden sm:inline text-[11px] font-medium max-w-[80px] truncate text-left">
                  {currentUser.name.split(' ')[0]}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide down Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            id="search-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-0 z-50 bg-white shadow-xl border-b border-[#ECE8EC]"
          >
            <div className="max-w-[800px] mx-auto px-6 py-8 relative">
              <button 
                id="search-close-btn"
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-8 right-6 text-gray-400 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h4 className="text-xs uppercase tracking-[0.15em] text-gray-400 mb-4 font-medium">Cari Koleksi VÉRA</h4>
              <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-brand pb-2">
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik nama produk, scent notes, atau kategori..."
                  className="w-full text-lg bg-transparent border-none text-[#1a102d] placeholder-gray-300 font-sans pr-4"
                  autoFocus
                />
                <button type="submit" className="text-brand hover:opacity-75 transition-opacity">
                  <Search className="w-5 h-5" />
                </button>
              </form>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="text-gray-400">Rekomendasi:</span>
                {['Santal', 'EDP', 'Linen', 'Knit', 'Brass', 'Glass Speaker'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      navigateTo('shop', { query: tag });
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="text-brand hover:underline font-medium"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-out Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            
            {/* Drawer */}
            <motion.div 
              id="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#ECE8EC] pb-4 mb-6">
                  <span className="text-lg font-bold tracking-[0.2em] text-[#2c1b47]">VÉRA</span>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-1">
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4 text-sm font-semibold uppercase tracking-wider text-[#1a102d]">
                  <button 
                    onClick={() => { navigateTo('home'); setIsMobileMenuOpen(false); }}
                    className="text-left py-2 border-b border-gray-50 hover:text-brand"
                  >
                    Beranda
                  </button>
                  <button 
                    onClick={() => { navigateTo('shop'); setIsMobileMenuOpen(false); }}
                    className="text-left py-2 border-b border-gray-50 hover:text-brand"
                  >
                    Koleksi
                  </button>
                  <button 
                    onClick={() => { navigateTo('account', { tab: 'wishlist' }); setIsMobileMenuOpen(false); }}
                    className="text-left py-2 border-b border-gray-50 hover:text-brand"
                  >
                    Wishlist
                  </button>
                  <button 
                    onClick={() => { navigateTo('account'); setIsMobileMenuOpen(false); }}
                    className="text-left py-2 border-b border-gray-50 hover:text-brand"
                  >
                    Akun Saya
                  </button>
                  <button 
                    onClick={() => { navigateTo('admin'); setIsMobileMenuOpen(false); }}
                    className="text-left py-2 text-gray-500 flex items-center gap-1.5"
                  >
                    <Settings className="w-4 h-4" /> Panel Admin
                  </button>
                </div>
              </div>

              <div className="text-[10px] text-gray-400 border-t border-gray-100 pt-4">
                © 2026 VÉRA Atelier. Handcrafted luxury items.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
