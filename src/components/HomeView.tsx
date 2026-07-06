import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { MOCK_CATEGORIES, MOCK_BANNERS, MOCK_FAQ, MOCK_INSTAGRAM } from '../data';
import { ArrowRight, Sparkles, Clock, Star, Heart, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const HomeView: React.FC = () => {
  const { navigateTo, products, toggleWishlist, wishlist } = useStore();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Real-time ticking Countdown State for Flash Sale (2h 14m 45s style)
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 48,
    seconds: 32,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset
          return { hours: 3, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter products for featured list
  const featuredProducts = products.slice(0, 4);
  const bestSellers = products.slice(4, 8);
  const flashSaleProduct = products.find(p => p.id === 'p8') || products[0];

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d]">
      
      {/* 1. EDITORIAL ASYMMETRIC HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 pt-12 pb-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left column: Asymmetric typography */}
        <div className="md:col-span-7 space-y-6 md:pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2c1b47]/5 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#2c1b47] font-medium">
            <Sparkles className="w-3 h-3 text-[#c3a875]" />
            <span>Koleksi Edisi Terbatas 2026</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-[#1a102d] leading-[1.1]">
            Menghadirkan Keheningan Dalam <span className="font-serif italic font-normal text-[#2c1b47]">Ruang Hidup</span> Anda.
          </h1>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed max-w-lg">
            Kami mengkurasi dan memformulasi wewangian aromaterapi, busana linen berpotongan santai, serta benda-benda interior berbahan kuningan mentah dan tanah liat vulkanik. Didesain secara fungsional untuk menenangkan indra.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              id="hero-shop-btn"
              onClick={() => navigateTo('shop')}
              className="px-8 py-3 bg-[#2c1b47] hover:bg-[#1a102d] text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-[#2c1b47]/10"
            >
              Jelajahi Koleksi
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-philosophy-btn"
              onClick={() => {
                const el = document.getElementById('story');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 border border-gray-200 hover:border-[#2c1b47] text-[#1a102d] hover:text-[#2c1b47] text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 text-center"
            >
              Baca Filosofi VÉRA
            </button>
          </div>
        </div>

        {/* Right column: Offset high-end staggered visuals */}
        <div className="md:col-span-5 relative flex justify-center items-center mt-8 md:mt-0">
          {/* Decorative frame box */}
          <div className="absolute -inset-4 border border-[#2c1b47]/10 pointer-events-none rounded-lg" />
          
          {/* Main Visual */}
          <div className="relative w-full aspect-[4/5] bg-gray-100 overflow-hidden shadow-2xl rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80"
              alt="Atmospheric Sandalwood Room Scent"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            {/* Small offset floating overlay card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 flex items-center justify-between border border-[#2c1b47]/10 shadow-lg">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#c3a875] font-semibold">Featured Scent</span>
                <p className="text-xs font-bold text-[#1a102d] tracking-wide">Santal Nobile Room Mist</p>
              </div>
              <button
                onClick={() => navigateTo('product', { productId: 'p2' })}
                className="w-8 h-8 rounded-full bg-[#2c1b47] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHRONOLOGICAL TICKING FLASH SALE BANNER */}
      <section className="bg-[#2c1b47] text-white py-12 px-6">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-[#c3a875] text-xs uppercase tracking-widest font-bold">
              <Clock className="w-4 h-4 animate-pulse" />
              <span>Flash Sale Terbatas</span>
            </div>
            <h3 className="text-2xl font-light tracking-wide text-white font-serif">Alokasi Studio Terbatas</h3>
            <p className="text-[11px] text-gray-300 leading-relaxed">
              Dapatkan produk fungsional eksklusif dengan harga apresiasi artisan sebelum stok bahan baku kami habis.
            </p>
          </div>

          {/* Real-time elegant Countdown digits */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start gap-4">
            {[
              { label: 'JAM', value: timeLeft.hours },
              { label: 'MENIT', value: timeLeft.minutes },
              { label: 'DETIK', value: timeLeft.seconds }
            ].map((unit, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded border border-white/10 flex items-center justify-center text-xl font-bold font-mono tracking-wider">
                  {unit.value.toString().padStart(2, '0')}
                </div>
                <span className="text-[8px] tracking-[0.2em] mt-1.5 text-gray-400 font-semibold">{unit.label}</span>
              </div>
            ))}
          </div>

          {/* Target Product item card */}
          <div className="lg:col-span-4 bg-white/5 rounded-lg border border-white/10 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={flashSaleProduct.images[0]}
                alt={flashSaleProduct.name}
                className="w-12 h-12 object-cover rounded bg-white/10"
              />
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-white truncate max-w-[150px]">
                  {flashSaleProduct.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-[#c3a875] font-bold">
                    Rp {(flashSaleProduct.price * 0.9).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-gray-400 line-through">
                    Rp {flashSaleProduct.price.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigateTo('product', { productId: flashSaleProduct.id })}
              className="px-4 py-2 bg-[#c3a875] hover:bg-white text-black hover:text-[#2c1b47] text-[10px] uppercase tracking-widest font-bold transition-all"
            >
              Beli Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* 3. POPULAR CATEGORIES - EDITORIAL GRID */}
      <section className="max-w-[1280px] mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-gray-100 pb-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Direktori Kurasi</span>
            <h2 className="text-2xl font-light tracking-tight text-[#1a102d] mt-1">Kategori Utama</h2>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs uppercase tracking-widest font-semibold text-brand hover:underline flex items-center gap-2"
          >
            Lihat Semua Koleksi
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => navigateTo('shop', { category: cat.name })}
              className="group cursor-pointer bg-white border border-[#ECE8EC] overflow-hidden hover:shadow-xl transition-all duration-500 rounded-sm"
            >
              <div className="aspect-[4/3] bg-gray-50 overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#2c1b47]/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="text-sm font-semibold tracking-wide text-[#1a102d] group-hover:text-brand transition-colors">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-gray-500 leading-normal line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ASYMMETRIC MASONRY FEATURED PRODUCTS */}
      <section className="bg-white py-20 border-y border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Pilihan Kurator</span>
            <h2 className="text-3xl font-light tracking-tight text-[#1a102d]">Produk Unggulan Musim Ini</h2>
            <div className="w-12 h-[1px] bg-[#2c1b47] mx-auto mt-4" />
            <p className="text-xs text-gray-400 leading-relaxed">
              Setiap rilis dikerjakan dalam jumlah terbatas untuk memastikan kualitas material premium dan keaslian karya dari para pengrajin lokal kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod) => {
              const discountedPrice = prod.discount 
                ? prod.price * (1 - prod.discount / 100) 
                : prod.price;

              return (
                <div key={prod.id} className="group relative flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Image Area */}
                    <div className="aspect-[3/4] bg-gray-50 relative overflow-hidden shadow-sm rounded-sm border border-gray-100">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      
                      {/* Hover action overlay */}
                      <div className="absolute inset-0 bg-[#2c1b47]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Labels */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {prod.discount && (
                          <span className="bg-[#2c1b47] text-white text-[9px] uppercase tracking-wider font-bold py-1 px-2.5 rounded-sm shadow-md">
                            -{prod.discount}% Off
                          </span>
                        )}
                        {prod.stock <= 5 && prod.stock > 0 && (
                          <span className="bg-amber-500 text-white text-[9px] uppercase tracking-wider font-bold py-1 px-2.5 rounded-sm shadow-md">
                            Stok Menipis
                          </span>
                        )}
                      </div>

                      {/* Add to Wishlist float button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(prod.id);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${wishlist.includes(prod.id) ? 'bg-[#2c1b47] border-[#2c1b47] text-white shadow-md' : 'bg-white/80 border-gray-100 text-gray-600 hover:bg-white hover:text-[#2c1b47]'}`}
                      >
                        <Heart className="w-3.5 h-3.5" fill={wishlist.includes(prod.id) ? 'currentColor' : 'none'} />
                      </button>

                      {/* Details peek button */}
                      <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button
                          onClick={() => navigateTo('product', { productId: prod.id })}
                          className="w-full py-2.5 bg-white text-black hover:bg-[#2c1b47] hover:text-white text-[10px] uppercase tracking-widest font-bold transition-colors shadow-lg"
                        >
                          Lihat Detail Benda
                        </button>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-[0.15em] text-[#c3a875] font-semibold">
                        {prod.brand}
                      </span>
                      <h4 
                        onClick={() => navigateTo('product', { productId: prod.id })}
                        className="text-xs font-bold text-[#1a102d] hover:text-brand transition-colors cursor-pointer truncate"
                      >
                        {prod.name}
                      </h4>
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center text-amber-500">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-[10px] font-bold ml-0.5 text-gray-700">{prod.rating}</span>
                        </div>
                        <span className="text-[10px] text-gray-400">({prod.reviewCount} ulasan)</span>
                      </div>
                    </div>
                  </div>

                  {/* Price Block */}
                  <div className="mt-2 pt-2 border-t border-gray-50 flex items-center gap-2">
                    <span className="text-xs font-bold text-[#2c1b47]">
                      Rp {discountedPrice.toLocaleString('id-ID')}
                    </span>
                    {prod.discount && (
                      <span className="text-[10px] text-gray-400 line-through">
                        Rp {prod.price.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL SPLIT BRAND STORY */}
      <section id="story" className="max-w-[1280px] mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left: Philosophy and imagery */}
        <div className="md:col-span-5 relative">
          <div className="aspect-[4/5] bg-gray-50 overflow-hidden shadow-2xl relative rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80"
              alt="Artisan sewing garments"
              className="w-full h-full object-cover"
            />
            {/* Small subtle branding stamp */}
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-[8px] uppercase tracking-[0.3em] font-bold py-1 px-3">
              Est. 2024
            </div>
          </div>
          {/* Accent secondary smaller photo */}
          <div className="absolute -bottom-10 -right-6 hidden sm:block w-40 aspect-square bg-white p-2 shadow-lg border border-[#ECE8EC]">
            <img
              src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80"
              alt="Raw ceramics glazed"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Rich Narrative */}
        <div className="md:col-span-7 space-y-6 md:pl-8">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Filosofi & Integritas</span>
          <h2 className="text-3xl font-light tracking-tight text-[#1a102d] leading-snug">
            Dibuat Perlahan. Bertahan Untuk <span className="font-serif italic text-brand">Generasi</span> Mendatang.
          </h2>
          <div className="w-16 h-[1px] bg-brand" />
          
          <div className="space-y-4 text-xs text-gray-500 leading-relaxed">
            <p>
              VÉRA didirikan atas keresahan terhadap cepatnya perputaran tren modern yang mengabaikan nilai-nilai humanis di balik sebuah karya. Kami menolak proses otomatisasi tanpa jiwa dan memilih untuk bekerja langsung dengan para perajin lokal di Indonesia.
            </p>
            <p>
              Mulai dari tenun serat linen organik di pegunungan, pemahatan piring kuningan mentah secara manual di studio logam, hingga pencampuran botani murni untuk wewangian kami, setiap langkah membutuhkan waktu. Itulah mengapa kami menyebutnya sebagai barang lambat (slow goods) - benda yang membawa ketenangan tersendiri bagi pemiliknya.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            {[
              { stat: '100%', label: 'Bahan Alami' },
              { stat: '45+', label: 'Artisan Lokal' },
              { stat: '10th+', label: 'Daya Tahan Benda' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-lg font-bold text-brand font-mono">{item.stat}</p>
                <p className="text-[9px] uppercase tracking-wider text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEST SELLERS GRID WITH STAGGERED LAYOUT */}
      <section className="bg-white py-20 border-t border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Paling Digemari</span>
              <h2 className="text-2xl font-light tracking-tight text-[#1a102d] mt-1">Produk Terlaris</h2>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="text-xs uppercase tracking-widest font-semibold text-brand hover:underline"
            >
              Lihat Seluruh Katalog
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((prod) => {
              const discountedPrice = prod.discount 
                ? prod.price * (1 - prod.discount / 100) 
                : prod.price;

              return (
                <div key={prod.id} className="group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="aspect-[3/4] bg-gray-50 relative overflow-hidden rounded-sm border border-gray-100">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(prod.id);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${wishlist.includes(prod.id) ? 'bg-[#2c1b47] border-[#2c1b47] text-white' : 'bg-white/85 border-gray-100 text-gray-600 hover:bg-white hover:text-brand'}`}
                      >
                        <Heart className="w-3.5 h-3.5" fill={wishlist.includes(prod.id) ? 'currentColor' : 'none'} />
                      </button>

                      <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => navigateTo('product', { productId: prod.id })}
                          className="w-full py-2.5 bg-[#2c1b47] text-white text-[10px] uppercase tracking-widest font-bold transition-all hover:bg-[#1a102d] shadow-lg"
                        >
                          Rincian Produk
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-gray-400">{prod.brand}</span>
                      <h4 
                        onClick={() => navigateTo('product', { productId: prod.id })}
                        className="text-xs font-bold text-[#1a102d] hover:text-brand cursor-pointer truncate"
                      >
                        {prod.name}
                      </h4>
                      <div className="flex items-center gap-1">
                        <div className="flex text-amber-500">
                          <Star className="w-3 h-3 fill-current" />
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium ml-1">{prod.rating} / 5.0</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 flex items-center gap-2">
                    <span className="text-xs font-bold text-[#2c1b47]">
                      Rp {discountedPrice.toLocaleString('id-ID')}
                    </span>
                    {prod.discount && (
                      <span className="text-[10px] text-gray-400 line-through">
                        Rp {prod.price.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PREMIUM REAL TESTIMONIALS */}
      <section className="bg-[#faf9fb] py-24 border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Pengalaman Kolektor</span>
            <h2 className="text-3xl font-light tracking-tight text-[#1a102d]">Mengapresiasi Kualitas</h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Catatan autentik dari mereka yang telah membawa pulang benda-benda kurasi VÉRA ke dalam ruang pribadi mereka.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Wewangian Nuit Sombre benar-benar membawa ketenangan baru ke dalam ruang kerja saya. Transisi aroma bergamot ke kayu vetiver gosong terjadi secara anggun dan tidak membuat pusing.",
                author: "Arya Bimasakti",
                location: "Kolektor Seni, Jakarta",
                rating: 5,
                date: "14 April 2026",
              },
              {
                text: "Linen Kimono miliknya tebal namun sangat sejuk dipakai seharian di Ubud. Kerajinan tangannya sangat terlihat dari sambungan jahitan dalam yang bersih dan kancing cangkang kerang asli.",
                author: "Saskia Utami",
                location: "Desainer Interior, Bali",
                rating: 5,
                date: "03 Mei 2026",
              },
              {
                text: "The No. 4 Brass Hourglass adalah sebuah karya seni di atas meja kerja saya. Logam kuningan mentahnya mulai menunjukkan oksidasi alami, membuatnya terlihat semakin matang dan estetik.",
                author: "Danang Wijaya",
                location: "Arsitek, Surabaya",
                rating: 5,
                date: "18 Juni 2026",
              }
            ].map((test, idx) => (
              <div key={idx} className="bg-white border border-[#ECE8EC] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow rounded-sm relative">
                <MessageSquare className="absolute top-6 right-6 w-8 h-8 text-[#2c1b47]/5" />
                <div className="space-y-4">
                  <div className="flex text-amber-500 gap-0.5">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans italic">
                    "{test.text}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-[#1a102d]">{test.author}</h5>
                    <p className="text-[9px] text-[#c3a875] tracking-wider uppercase font-semibold mt-0.5">{test.location}</p>
                  </div>
                  <span className="text-[9px] text-gray-400 font-medium font-sans">{test.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE FAQ ACCORDIONS */}
      <section id="faq" className="bg-white py-24 border-t border-[#ECE8EC]">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Bantuan & Informasi</span>
            <h2 className="text-3xl font-light tracking-tight text-[#1a102d]">Pertanyaan Umum</h2>
            <div className="w-12 h-[1px] bg-brand mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {MOCK_FAQ.map((faq, idx) => (
              <div 
                key={idx} 
                className="border-b border-gray-100 pb-4 cursor-pointer"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              >
                <div className="flex items-center justify-between py-2 text-xs md:text-sm font-semibold text-[#1a102d] hover:text-[#2c1b47] transition-colors">
                  <span>{faq.question}</span>
                  <span className="text-lg font-mono font-light text-gray-400">
                    {activeFaq === idx ? '−' : '+'}
                  </span>
                </div>
                {activeFaq === idx && (
                  <div className="text-xs text-gray-500 leading-relaxed py-2 pl-1 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOVERING INSTAGRAM GALLERY */}
      <section className="bg-[#faf9fb] py-20 border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Kanal Visual Kami</span>
            <h2 className="text-2xl font-light tracking-tight text-[#1a102d]">#VERAlifestyle</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOCK_INSTAGRAM.map((photo) => (
              <div 
                key={photo.id}
                className="aspect-square bg-gray-50 relative group overflow-hidden shadow-sm hover:shadow-lg transition-all rounded-sm cursor-pointer"
              >
                <img
                  src={photo.url}
                  alt="Aesthetic lifestyle"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#2c1b47]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                  <span className="text-[9px] uppercase tracking-widest text-white font-bold font-mono">
                    {photo.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
