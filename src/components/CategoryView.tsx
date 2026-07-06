import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { MOCK_CATEGORIES, MOCK_BRANDS } from '../data';
import { Search, SlidersHorizontal, Grid, List, Star, Heart, X, ChevronRight } from 'lucide-react';

export const CategoryView: React.FC = () => {
  const { navigateTo, products, toggleWishlist, wishlist, viewParams } = useStore();

  // 1. Filter States
  const [searchQuery, setSearchQuery] = useState(viewParams.query || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(viewParams.category || 'All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(7000000); // 7jt max limit
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  
  // Layout States
  const [isListView, setIsListView] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  // Sync state if view params change (e.g. from header search or footer category)
  useEffect(() => {
    if (viewParams.query !== undefined) {
      setSearchQuery(viewParams.query);
    }
    if (viewParams.category !== undefined) {
      setSelectedCategory(viewParams.category);
    }
  }, [viewParams]);

  // Max price for reference in slider
  const maxProductPrice = 7000000;

  // 2. Filter Logic
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Search text matches name, brand, notes or description
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = searchQuery === '' || 
        prod.name.toLowerCase().includes(searchLower) ||
        prod.brand.toLowerCase().includes(searchLower) ||
        prod.description.toLowerCase().includes(searchLower) ||
        prod.category.toLowerCase().includes(searchLower);

      // Category match
      const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;

      // Brand match
      const matchesBrand = selectedBrand === 'All' || prod.brand === selectedBrand;

      // Price match (checks discounted price)
      const currentPrice = prod.discount 
        ? prod.price * (1 - prod.discount / 100) 
        : prod.price;
      const matchesPrice = currentPrice <= priceRange;

      // Rating match
      const matchesRating = prod.rating >= minRating;

      // Stock match
      const matchesStock = !inStockOnly || prod.stock > 0;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating && matchesStock;
    });
  }, [products, searchQuery, selectedCategory, selectedBrand, priceRange, minRating, inStockOnly]);

  // 3. Sort Logic
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-low') {
      list.sort((a, b) => {
        const pA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
        const pB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
        return pA - pB;
      });
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => {
        const pA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
        const pB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
        return pB - pA;
      });
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      // 'popular' default - by review count
      list.sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return list;
  }, [filteredProducts, sortBy]);

  // 4. Pagination (4 items per page to showcase pagination cleanly)
  const itemsPerPage = 4;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedProducts, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceRange(maxProductPrice);
    setMinRating(0);
    setInStockOnly(false);
    setCurrentPage(1);
  };

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24">
      {/* Breadcrumbs Header */}
      <div className="bg-[#2c1b47]/5 py-4 px-6 border-b border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          <button onClick={() => navigateTo('home')} className="hover:text-[#2c1b47]">Beranda</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="text-[#2c1b47]">Koleksi Galeri Benda</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FILTERS (DESKTOP) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8 bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm sticky top-24 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#1a102d] font-bold">Filter Kurasi</h3>
            <button
              onClick={handleResetFilters}
              className="text-[10px] uppercase tracking-wider text-brand hover:underline font-semibold"
            >
              Reset
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Cari Benda</label>
            <div className="flex items-center border border-gray-100 p-2 bg-[#faf9fb] rounded-sm">
              <input
                id="cat-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder="Santal, mohair, dll..."
                className="w-full text-xs bg-transparent border-none text-[#1a102d] placeholder-gray-400 font-sans"
              />
              <Search className="w-3.5 h-3.5 text-gray-400" />
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Kategori</label>
            <div className="flex flex-col space-y-1.5 text-xs">
              {['All', ...MOCK_CATEGORIES.map(c => c.name)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                  className={`text-left py-1 hover:text-brand transition-colors ${selectedCategory === cat ? 'text-brand font-bold border-l-2 border-brand pl-2' : 'text-gray-500 pl-0'}`}
                >
                  {cat === 'All' ? 'Semua Produk' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Brand List */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Artisan Studio</label>
            <div className="flex flex-col space-y-1.5 text-xs">
              {['All', ...MOCK_BRANDS.map(b => b.name)].map((brand) => (
                <button
                  key={brand}
                  onClick={() => { setSelectedBrand(brand); setCurrentPage(1); }}
                  className={`text-left py-1 hover:text-brand transition-colors ${selectedBrand === brand ? 'text-brand font-bold border-l-2 border-brand pl-2' : 'text-gray-500 pl-0'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Elegant Solid Price Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Harga Maksimum</label>
              <span className="text-[10px] font-bold text-brand font-mono">
                Rp {priceRange.toLocaleString('id-ID')}
              </span>
            </div>
            <input
              id="cat-price-slider"
              type="range"
              min="500000"
              max={maxProductPrice}
              step="100000"
              value={priceRange}
              onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
              className="w-full accent-[#2c1b47] h-[2px] bg-gray-200 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-gray-400 font-mono">
              <span>Rp 500k</span>
              <span>Rp 7.0M</span>
            </div>
          </div>

          {/* Rating filter */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Rating Minimal</label>
            <div className="flex gap-2">
              {[0, 4, 4.5, 4.8].map((rating) => (
                <button
                  key={rating}
                  onClick={() => { setMinRating(rating); setCurrentPage(1); }}
                  className={`flex-1 py-1 px-1.5 text-[9px] font-bold uppercase border rounded-sm transition-colors text-center ${minRating === rating ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-[#faf9fb] border-gray-100 text-gray-500 hover:border-brand'}`}
                >
                  {rating === 0 ? 'Semua' : `${rating} ★`}
                </button>
              ))}
            </div>
          </div>

          {/* Availability checkbox */}
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <input
              id="cat-instock-checkbox"
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => { setInStockOnly(e.target.checked); setCurrentPage(1); }}
              className="accent-brand w-3.5 h-3.5"
            />
            <span className="text-xs text-gray-600 font-medium">Hanya produk tersedia</span>
          </div>
        </aside>

        {/* RIGHT COLUMN: CATALOG DISPLAY */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Controls Bar: Sort, view toggle, filter button (mobile) */}
          <div className="bg-white border border-[#ECE8EC] px-4 py-3 rounded-sm flex items-center justify-between shadow-sm">
            
            {/* Mobile Filter Toggle */}
            <button
              id="cat-mobile-filter-btn"
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 p-2 border border-gray-200 text-xs font-semibold uppercase tracking-wider rounded-sm text-[#2c1b47] hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>

            {/* Total count message */}
            <p className="text-[11px] text-gray-500">
              Menampilkan <span className="font-bold text-[#1a102d]">{sortedProducts.length}</span> produk kurasi
            </p>

            <div className="flex items-center gap-4">
              {/* Sorting options dropdown */}
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold hidden sm:inline">Urutkan:</span>
                <select
                  id="cat-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#faf9fb] border border-gray-100 rounded-sm text-xs font-medium py-1 px-2.5 text-[#1a102d] cursor-pointer"
                >
                  <option value="popular">Tingkat Kepopuleran</option>
                  <option value="price-low">Harga: Rendah ke Tinggi</option>
                  <option value="price-high">Harga: Tinggi ke Rendah</option>
                  <option value="rating">Ulasan Tertinggi</option>
                </select>
              </div>

              {/* Grid / List Toggles */}
              <div className="hidden sm:flex items-center gap-1 border-l border-gray-100 pl-4">
                <button
                  onClick={() => setIsListView(false)}
                  className={`p-1.5 rounded-sm transition-colors ${!isListView ? 'bg-[#2c1b47]/10 text-[#2c1b47]' : 'text-gray-400 hover:text-[#2c1b47]'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsListView(true)}
                  className={`p-1.5 rounded-sm transition-colors ${isListView ? 'bg-[#2c1b47]/10 text-[#2c1b47]' : 'text-gray-400 hover:text-[#2c1b47]'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filtering Badges */}
          {(selectedCategory !== 'All' || selectedBrand !== 'All' || minRating > 0 || inStockOnly || searchQuery) && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Kriteria aktif:</span>
              {selectedCategory !== 'All' && (
                <span className="bg-[#2c1b47]/5 border border-brand/10 text-brand text-[10px] font-semibold py-1 px-2.5 rounded-full flex items-center gap-1">
                  Kategori: {selectedCategory}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {selectedBrand !== 'All' && (
                <span className="bg-[#2c1b47]/5 border border-brand/10 text-brand text-[10px] font-semibold py-1 px-2.5 rounded-full flex items-center gap-1">
                  Artisan: {selectedBrand}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedBrand('All')} />
                </span>
              )}
              {searchQuery && (
                <span className="bg-[#2c1b47]/5 border border-brand/10 text-brand text-[10px] font-semibold py-1 px-2.5 rounded-full flex items-center gap-1">
                  Kata Kunci: "{searchQuery}"
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                </span>
              )}
              {minRating > 0 && (
                <span className="bg-[#2c1b47]/5 border border-brand/10 text-brand text-[10px] font-semibold py-1 px-2.5 rounded-full flex items-center gap-1">
                  Rating {minRating}★+
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setMinRating(0)} />
                </span>
              )}
              {inStockOnly && (
                <span className="bg-[#2c1b47]/5 border border-brand/10 text-brand text-[10px] font-semibold py-1 px-2.5 rounded-full flex items-center gap-1">
                  Tersedia Saja
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setInStockOnly(false)} />
                </span>
              )}
            </div>
          )}

          {/* Grid Layout of Items */}
          {paginatedProducts.length > 0 ? (
            <div className={isListView ? "space-y-4" : "grid grid-cols-1 sm:grid-cols-2 gap-6"}>
              {paginatedProducts.map((prod) => {
                const discountedPrice = prod.discount 
                  ? prod.price * (1 - prod.discount / 100) 
                  : prod.price;

                return (
                  <div
                    key={prod.id}
                    onClick={() => navigateTo('product', { productId: prod.id })}
                    className={`bg-white border border-[#ECE8EC] overflow-hidden rounded-sm hover:shadow-lg transition-all cursor-pointer group ${isListView ? 'flex flex-col sm:flex-row h-auto sm:h-56' : 'flex flex-col justify-between'}`}
                  >
                    {/* Image Box */}
                    <div className={`bg-gray-50 relative overflow-hidden ${isListView ? 'w-full sm:w-52 h-48 sm:h-full shrink-0' : 'aspect-[4/3] w-full'}`}>
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {prod.discount && (
                        <span className="absolute top-3 left-3 bg-[#2c1b47] text-white text-[9px] uppercase tracking-widest font-bold py-1 px-2 shadow-sm">
                          -{prod.discount}% Off
                        </span>
                      )}
                      {prod.stock === 0 && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center">
                          <span className="bg-white/95 text-black border border-gray-100 text-[10px] uppercase tracking-widest font-bold py-1.5 px-3.5">
                            Stok Habis
                          </span>
                        </div>
                      )}
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(prod.id);
                        }}
                        className={`absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center border transition-all ${wishlist.includes(prod.id) ? 'bg-[#2c1b47] border-[#2c1b47] text-white shadow-md' : 'bg-white/80 border-gray-50 text-gray-500 hover:bg-white'}`}
                      >
                        <Heart className="w-3 h-3" fill={wishlist.includes(prod.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {/* Content Box */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[9px] uppercase tracking-[0.15em] text-[#c3a875] font-semibold">{prod.brand}</span>
                          <span className="text-[10px] text-gray-400 font-mono">SKU: {prod.sku.split('-').slice(1).join('-')}</span>
                        </div>
                        <h4 className="text-xs font-bold text-[#1a102d] group-hover:text-brand transition-colors line-clamp-1">
                          {prod.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 leading-normal line-clamp-2">
                          {prod.description}
                        </p>
                        
                        <div className="flex items-center gap-1.5 pt-1">
                          <div className="flex items-center text-amber-500">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-[10px] font-bold ml-0.5 text-gray-700">{prod.rating}</span>
                          </div>
                          <span className="text-[10px] text-gray-400">({prod.reviewCount} ulasan)</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-50 flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-[#2c1b47]">
                            Rp {discountedPrice.toLocaleString('id-ID')}
                          </span>
                          {prod.discount && (
                            <span className="text-[9px] text-gray-400 line-through">
                              Rp {prod.price.toLocaleString('id-ID')}
                            </span>
                          )}
                        </div>
                        
                        <span className="text-[9px] uppercase tracking-widest font-bold text-brand group-hover:underline flex items-center gap-1">
                          Seksi Rincian <span>→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-[#ECE8EC] rounded-sm p-12 text-center space-y-4">
              <p className="text-xs text-gray-400">Tidak ada produk kurasi yang cocok dengan kriteria filter Anda.</p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2 border border-[#2c1b47] text-[#2c1b47] hover:bg-[#2c1b47] hover:text-white text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Reset Semua Filter
              </button>
            </div>
          )}

          {/* Numerical Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8 border-t border-gray-100">
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-gray-200 text-xs rounded-sm font-semibold text-gray-500 hover:border-brand disabled:opacity-40 transition-colors"
              >
                Sebelumnya
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePageChange(idx + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-sm text-xs font-bold transition-all ${currentPage === idx + 1 ? 'bg-[#2c1b47] text-white' : 'bg-white border border-gray-200 text-gray-500 hover:border-brand'}`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-gray-200 text-xs rounded-sm font-semibold text-gray-500 hover:border-brand disabled:opacity-40 transition-colors"
              >
                Berikutnya
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FILTER SIDEBAR DRAWER OVERLAY */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setIsMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
          />
          {/* Slide panel */}
          <div className="absolute inset-y-0 left-0 w-full max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d]">Filter Katalog</h3>
                <button onClick={() => setIsMobileFiltersOpen(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Cari Benda</label>
                <div className="flex items-center border border-gray-100 p-2 bg-[#faf9fb] rounded-sm">
                  <input
                    id="cat-mobile-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                    placeholder="Masukkan nama produk..."
                    className="w-full text-xs bg-transparent border-none text-[#1a102d] font-sans"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Kategori</label>
                <div className="flex flex-wrap gap-1.5">
                  {['All', ...MOCK_CATEGORIES.map(c => c.name)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                      className={`py-1 px-2.5 text-[10px] font-medium border rounded-full ${selectedCategory === cat ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-white border-gray-200 text-gray-500'}`}
                    >
                      {cat === 'All' ? 'Semua Kategori' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Artisan Studio</label>
                <div className="flex flex-wrap gap-1.5">
                  {['All', ...MOCK_BRANDS.map(b => b.name)].map((brand) => (
                    <button
                      key={brand}
                      onClick={() => { setSelectedBrand(brand); setCurrentPage(1); }}
                      className={`py-1 px-2.5 text-[10px] font-medium border rounded-full ${selectedBrand === brand ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-white border-gray-200 text-gray-500'}`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Harga Maksimum</label>
                  <span className="text-[10px] font-bold text-brand font-mono">Rp {priceRange.toLocaleString('id-ID')}</span>
                </div>
                <input
                  id="cat-mobile-price-slider"
                  type="range"
                  min="500000"
                  max={maxProductPrice}
                  step="100000"
                  value={priceRange}
                  onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full accent-brand h-[2px] bg-gray-200 cursor-pointer"
                />
              </div>

              {/* Stock check */}
              <div className="flex items-center gap-2">
                <input
                  id="cat-mobile-instock-checkbox"
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => { setInStockOnly(e.target.checked); setCurrentPage(1); }}
                  className="accent-brand w-3.5 h-3.5"
                />
                <span className="text-xs text-gray-600 font-medium">Hanya produk tersedia</span>
              </div>
            </div>

            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full py-3 bg-[#2c1b47] text-white text-xs uppercase tracking-widest font-bold mt-6"
            >
              Terapkan Filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
