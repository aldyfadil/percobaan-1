import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Star, Heart, Share2, Plus, Minus, Check, ChevronRight, MessageSquare, AlertCircle } from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    viewParams, 
    products, 
    cart, 
    addToCart, 
    toggleWishlist, 
    wishlist, 
    reviews, 
    addReview, 
    recentlyViewed, 
    addToRecentlyViewed,
    navigateTo 
  } = useStore();

  const productId = viewParams.productId || 'p1';

  // Find the current active product
  const product = useMemo(() => {
    return products.find((p) => p.id === productId) || products[0];
  }, [products, productId]);

  // Track product view history
  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product.id);
    }
  }, [product, addToRecentlyViewed]);

  // Gallery Active Image Index
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  // Variant Selections State
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications'>('description');

  // Review Form States
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Reset indices on product change
  useEffect(() => {
    setActiveImgIdx(0);
    setQuantity(1);
    setReviewSuccess(false);
    
    // Initialize variant selections to first available options
    if (product && product.variants) {
      const initial: { [key: string]: string } = {};
      product.variants.forEach((v) => {
        initial[v.name] = v.options[0];
      });
      setSelectedVariants(initial);
    }
  }, [product]);

  // Pricing math
  const discountedPrice = useMemo(() => {
    if (!product) return 0;
    return product.discount 
      ? product.price * (1 - product.discount / 100) 
      : product.price;
  }, [product]);

  // Filter reviews for this specific product
  const productReviews = useMemo(() => {
    return reviews.filter((r) => r.productId === product.id);
  }, [reviews, product]);

  // Get related products (same category, excluding current product)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  // Get recently viewed details
  const recentlyViewedItems = useMemo(() => {
    return recentlyViewed
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => !!p && p.id !== product.id)
      .slice(0, 4);
  }, [recentlyViewed, products, product]);

  const [shareText, setShareText] = useState('Salin Tautan');
  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setShareText('Tautan Disalin!');
    setTimeout(() => setShareText('Salin Tautan'), 3000);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity, selectedVariants);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, quantity, selectedVariants);
    navigateTo('cart');
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewComment.trim()) {
      addReview(product.id, reviewName, reviewRating, reviewComment);
      setReviewName('');
      setReviewComment('');
      setReviewRating(5);
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 5000);
    }
  };

  if (!product) {
    return <div className="p-12 text-center text-xs">Sedang memuat benda...</div>;
  }

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24">
      {/* Breadcrumb Header */}
      <div className="bg-[#2c1b47]/5 py-4 px-6 border-b border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          <button onClick={() => navigateTo('home')} className="hover:text-brand">Beranda</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={() => navigateTo('shop')} className="hover:text-brand">Koleksi</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="text-gray-400">{product.category}</span>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="text-[#2c1b47] truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: INTERACTIVE IMAGE GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main view container */}
            <div 
              id="detail-main-image-container"
              className="aspect-[4/5] bg-white border border-[#ECE8EC] overflow-hidden relative rounded-sm group cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={product.images[activeImgIdx]}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${isZoomed ? 'scale-150' : 'scale-100'}`}
              />
              
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[9px] uppercase tracking-widest font-bold py-1 px-2.5 border border-gray-100 rounded-sm">
                Ketuk gambar untuk Zoom
              </div>

              {product.discount && (
                <span className="absolute top-4 right-4 bg-[#2c1b47] text-white text-[9px] uppercase tracking-wider font-bold py-1 px-2.5 rounded-sm shadow-md">
                  -{product.discount}% Off
                </span>
              )}
            </div>

            {/* Thumbnail selector strips */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setActiveImgIdx(idx); setIsZoomed(false); }}
                    className={`w-20 aspect-square border overflow-hidden rounded-sm bg-white transition-all ${activeImgIdx === idx ? 'border-[#2c1b47] ring-1 ring-[#2c1b47]' : 'border-gray-200 hover:border-[#2c1b47]'}`}
                  >
                    <img src={img} alt="Thumbnail preview" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: RICH METADATA & PURCHASE SELECTION */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2 border-b border-gray-100 pb-5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#c3a875] font-bold">
                {product.brand} • {product.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-light tracking-tight text-[#1a102d]">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 pt-1">
                <div className="flex items-center text-amber-500 gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-xs font-bold text-gray-700 ml-1 font-mono">{product.rating}</span>
                </div>
                <span className="text-xs text-gray-400">({productReviews.length} ulasan pembeli)</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="space-y-1 bg-[#2c1b47]/5 p-4 rounded-sm border border-[#2c1b47]/5">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#2c1b47]">
                  Rp {discountedPrice.toLocaleString('id-ID')}
                </span>
                {product.discount && (
                  <span className="text-sm text-gray-400 line-through">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-gray-400">
                Pajak Terkait PPN 11% akan ditotal saat seksi ringkasan pesanan.
              </p>
            </div>

            {/* Technical SKU and Stock */}
            <div className="grid grid-cols-2 gap-4 text-xs border-b border-gray-100 pb-5">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Nomor Model / SKU</span>
                <span className="font-mono font-medium text-[#1a102d]">{product.sku}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Ketersediaan Stok</span>
                {product.stock > 0 ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                    Tersedia ({product.stock} Unit)
                  </span>
                ) : (
                  <span className="text-rose-600 font-bold flex items-center gap-1 mt-0.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Stok Kosong
                  </span>
                )}
              </div>
            </div>

            {/* Dynamic Variant Selector Loops */}
            {product.variants && product.variants.map((v) => (
              <div key={v.name} className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">
                  Pilih {v.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((option) => {
                    const isSelected = selectedVariants[v.name] === option;
                    return (
                      <button
                        key={option}
                        onClick={() => setSelectedVariants(prev => ({ ...prev, [v.name]: option }))}
                        className={`py-1.5 px-3.5 text-xs font-medium border rounded-sm transition-all ${isSelected ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-[#2c1b47]'}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity adjustment & Actions */}
            <div className="space-y-4 pt-2">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">
                Jumlah Benda
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 bg-white">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={product.stock === 0}
                    className="p-2.5 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    disabled={product.stock === 0 || quantity >= product.stock}
                    className="p-2.5 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors disabled:opacity-40"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 border text-xs font-bold uppercase tracking-wider rounded-sm transition-colors ${wishlist.includes(product.id) ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-brand hover:text-brand'}`}
                >
                  <Heart className="w-4 h-4" fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                  <span>{wishlist.includes(product.id) ? 'Favorit' : 'Tambah Ke Favorit'}</span>
                </button>
              </div>

              {/* Purchase Buttons */}
              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  id="detail-add-to-cart"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="w-full py-3.5 bg-white border-2 border-[#2c1b47] text-[#2c1b47] hover:bg-[#2c1b47]/5 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Tambah Ke Keranjang Belanja
                </button>
                <button
                  id="detail-buy-now"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="w-full py-4 bg-[#2c1b47] hover:bg-[#1a102d] text-white text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#2c1b47]/10"
                >
                  Beli & Selesaikan Pembayaran
                </button>
              </div>
            </div>

            {/* Utility details link */}
            <div className="flex items-center justify-between text-xs pt-4 border-t border-gray-100">
              <button
                onClick={handleShare}
                className="text-gray-500 hover:text-[#2c1b47] flex items-center gap-1.5 transition-colors font-medium"
              >
                <Share2 className="w-4 h-4" />
                <span>{shareText}</span>
              </button>
              <div className="text-gray-400">
                Pengiriman Berasuransi Seluruh Indonesia
              </div>
            </div>
          </div>
        </div>

        {/* DETAILS ACCORDION CHANNELS (DESCRIPTION vs SPECIFICATIONS) */}
        <div className="mt-20 border border-[#ECE8EC] bg-white rounded-sm">
          <div className="flex border-b border-gray-100 text-xs uppercase tracking-wider font-semibold">
            <button
              onClick={() => setActiveTab('description')}
              className={`flex-1 py-4 text-center border-b-2 transition-colors ${activeTab === 'description' ? 'border-brand text-brand font-bold bg-gray-50/50' : 'border-transparent text-gray-400 hover:text-black'}`}
            >
              Tentang Produk
            </button>
            <button
              onClick={() => setActiveTab('specifications')}
              className={`flex-1 py-4 text-center border-b-2 transition-colors ${activeTab === 'specifications' ? 'border-brand text-brand font-bold bg-gray-50/50' : 'border-transparent text-gray-400 hover:text-black'}`}
            >
              Spesifikasi Lengkap
            </button>
          </div>
          
          <div className="p-8">
            {activeTab === 'description' ? (
              <div className="space-y-4 text-xs text-gray-500 leading-relaxed max-w-3xl">
                <p className="text-sm font-semibold text-[#1a102d]">
                  {product.description}
                </p>
                <p>
                  {product.longDescription}
                </p>
              </div>
            ) : (
              <div className="max-w-2xl divide-y divide-gray-100">
                {product.specifications && product.specifications.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-3 py-3 text-xs gap-4">
                    <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">{spec.label}</span>
                    <span className="col-span-2 text-gray-600 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DYNAMIC REVIEWS ENGINE */}
        <section className="mt-20 bg-white border border-[#ECE8EC] rounded-sm p-8">
          <h3 className="text-base uppercase tracking-[0.15em] text-[#1a102d] font-bold border-b border-gray-100 pb-4 mb-6">
            Ulasan Pembeli ({productReviews.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Reviews display strip */}
            <div className="md:col-span-7 space-y-6">
              {productReviews.length > 0 ? (
                productReviews.map((rev) => (
                  <div key={rev.id} className="border-b border-gray-50 pb-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#1a102d]">{rev.userName}</span>
                        <div className="flex text-amber-500 gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">{rev.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed italic font-sans pr-4">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400 italic">Belum ada ulasan untuk benda ini. Jadilah yang pertama memberikan ulasan.</p>
              )}
            </div>

            {/* Write a review form (REAL-TIME UPDATES STATE!) */}
            <div className="md:col-span-5 bg-[#faf9fb] border border-gray-100 p-6 rounded-sm">
              <h4 className="text-xs uppercase tracking-widest text-[#1a102d] font-bold mb-4">Tulis Ulasan Benda</h4>
              
              <form onSubmit={handleAddReviewSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block">Nama Lengkap</label>
                  <input
                    id="rev-name-input"
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Contoh: Aldiansyah"
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block">Peringkat Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="text-amber-500 p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-current' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block">Detail Komentar</label>
                  <textarea
                    id="rev-comment-textarea"
                    required
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Bagikan pengalaman Anda mengenai kualitas benda, tekstur, atau wanginya..."
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#2c1b47] hover:bg-black text-white text-[10px] uppercase tracking-widest font-bold transition-all shadow-md"
                >
                  Kirim Ulasan Benda
                </button>
              </form>

              {reviewSuccess && (
                <div className="mt-4 p-3 bg-emerald-50 text-emerald-800 text-xs rounded-sm border border-emerald-100 font-sans italic flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Ulasan Anda berhasil terekam dan ditayangkan secara langsung!</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h3 className="text-base uppercase tracking-[0.15em] text-[#1a102d] font-bold border-b border-gray-100 pb-4 mb-8">
              Benda Sejenis
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => navigateTo('product', { productId: p.id })}
                  className="group cursor-pointer space-y-3"
                >
                  <div className="aspect-[3/4] bg-gray-50 overflow-hidden relative border border-gray-100 rounded-sm">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#c3a875] font-semibold">{p.brand}</span>
                    <h4 className="text-xs font-bold text-[#1a102d] truncate group-hover:text-brand">{p.name}</h4>
                    <p className="text-xs text-[#2c1b47] font-bold">
                      Rp {p.discount ? (p.price * (1 - p.discount/100)).toLocaleString('id-ID') : p.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RECENTLY VIEWED (Tracks client state) */}
        {recentlyViewedItems.length > 0 && (
          <section className="mt-20">
            <h3 className="text-base uppercase tracking-[0.15em] text-[#1a102d] font-bold border-b border-gray-100 pb-4 mb-8">
              Terakhir Anda Lihat
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewedItems.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => navigateTo('product', { productId: p.id })}
                  className="group cursor-pointer space-y-3 flex items-center gap-4 bg-white border border-[#ECE8EC] p-3 rounded-sm"
                >
                  <img src={p.images[0]} alt={p.name} className="w-12 h-16 object-cover bg-gray-50 shrink-0 border rounded-xs" />
                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[8px] uppercase tracking-wider text-gray-400 block">{p.brand}</span>
                    <h4 className="text-[11px] font-bold text-[#1a102d] truncate block">{p.name}</h4>
                    <p className="text-[11px] text-[#2c1b47] font-bold">
                      Rp {p.discount ? (p.price * (1 - p.discount/100)).toLocaleString('id-ID') : p.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
