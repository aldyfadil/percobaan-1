import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, Tag, Info, ShieldCheck } from 'lucide-react';

export const CartView: React.FC = () => {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    appliedCoupon, 
    applyCouponCode, 
    removeCoupon, 
    navigateTo 
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  
  // Shipping choice
  const [shippingMethod, setShippingMethod] = useState<'reg' | 'exp' | 'next-day'>('reg');

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    if (shippingMethod === 'exp') return 45000; // Sameday Express Courier
    if (shippingMethod === 'next-day') return 75000; // Next Day Courier
    return 15000; // Regular Cargo standard JNE/TIKI rate
  }, [cart, shippingMethod]);

  // Calculate prices
  const priceStats = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => {
      const itemPrice = item.product.discount 
        ? item.product.price * (1 - item.product.discount / 100)
        : item.product.price;
      return acc + itemPrice * item.quantity;
    }, 0);

    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percent') {
        discount = subtotal * (appliedCoupon.value / 100);
      } else {
        discount = appliedCoupon.value;
      }
    }

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * 0.11; // 11% PPN Indonesian VAT
    const grandTotal = taxableAmount + tax + shippingCost;

    return { subtotal, discount, tax, grandTotal };
  }, [cart, appliedCoupon, shippingCost]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!couponInput.trim()) return;

    const res = applyCouponCode(couponInput);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponInput('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleProceedToCheckout = () => {
    navigateTo('checkout', { 
      shippingMethod: shippingMethod === 'reg' ? 'Regular Cargo' : shippingMethod === 'exp' ? 'Express Courier (Sameday)' : 'Next-Day Express',
      shippingCost,
      discount: priceStats.discount,
      subtotal: priceStats.subtotal,
      tax: priceStats.tax,
      grandTotal: priceStats.grandTotal,
      voucherCode: appliedCoupon ? appliedCoupon.code : undefined,
    });
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24 flex items-center justify-center">
        <div className="max-w-md w-full px-6 text-center space-y-6">
          <div className="w-16 h-16 bg-[#2c1b47]/5 rounded-full flex items-center justify-center mx-auto text-[#2c1b47]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-light tracking-wide text-[#1a102d]">Keranjang Belanja Kosong</h2>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
              Belum ada benda atau aroma kurasi yang Anda masukkan ke dalam daftar belanja saat ini.
            </p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c1b47] hover:bg-black text-white text-xs uppercase tracking-widest font-bold transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Mulai Belanja Sekarang
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24">
      {/* Page Title */}
      <div className="bg-[#2c1b47]/5 py-10 px-6 border-b border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#c3a875] font-bold">Keranjang Belanja</span>
          <h1 className="text-3xl font-light tracking-tight text-[#1a102d]">Tas Belanja Anda</h1>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: ITEMS LIST */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#ECE8EC] rounded-sm p-6 shadow-sm">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 mb-5">
              Daftar Barang Belanja ({cart.length})
            </h3>

            <div className="divide-y divide-gray-100">
              {cart.map((item) => {
                const itemPrice = item.product.discount 
                  ? item.product.price * (1 - item.product.discount / 100)
                  : item.product.price;
                const totalItemPrice = itemPrice * item.quantity;

                return (
                  <div key={item.id} className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between gap-4">
                    
                    <div className="flex gap-4">
                      {/* Thumbnail wrapper */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover bg-gray-50 border border-gray-100 rounded-sm shrink-0"
                      />
                      
                      {/* Name and variants info */}
                      <div className="space-y-1.5 min-w-0">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block">{item.product.brand}</span>
                        <h4 
                          onClick={() => navigateTo('product', { productId: item.product.id })}
                          className="text-xs font-bold text-[#1a102d] hover:text-brand cursor-pointer truncate"
                        >
                          {item.product.name}
                        </h4>
                        
                        {/* Display Variant Choices */}
                        {Object.entries(item.selectedVariants).map(([name, opt]) => (
                          <span key={name} className="inline-block bg-gray-50 border border-gray-100 text-[10px] py-0.5 px-2 text-gray-500 rounded-xs font-medium mr-1.5">
                            {name}: {opt}
                          </span>
                        ))}

                        <span className="text-[10px] text-gray-400 block font-mono">SKU: {item.product.sku}</span>
                      </div>
                    </div>

                    {/* Quantity Adjustment + Prices */}
                    <div className="flex sm:flex-col justify-between items-end gap-3 shrink-0">
                      
                      {/* Trash action button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-rose-600 transition-colors order-2 sm:order-1"
                        title="Hapus barang"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex flex-col items-end gap-2 order-1 sm:order-2">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-gray-200 rounded-xs bg-white text-xs">
                          <button
                            onClick={() => updateCartQty(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-gray-400 hover:text-black hover:bg-gray-50 transition-all"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-bold font-mono text-[11px]">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQty(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="px-2 py-1 text-gray-400 hover:text-black hover:bg-gray-50 transition-all disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>

                        {/* Price computation */}
                        <div className="text-right">
                          <p className="text-xs font-bold text-[#2c1b47] font-mono">
                            Rp {totalItemPrice.toLocaleString('id-ID')}
                          </p>
                          <p className="text-[9px] text-gray-400">
                            (Rp {itemPrice.toLocaleString('id-ID')} / unit)
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* SHIPPING ESTIMATION CALCULATOR */}
          <div className="bg-white border border-[#ECE8EC] rounded-sm p-6 shadow-sm space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#1a102d]">
              Simulasi Ekspedisi & Pengiriman
            </h4>
            <p className="text-[11px] text-gray-500">
              Pilih opsi kurir untuk menghitung biaya pengiriman ke wilayah tujuan Anda:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { key: 'reg', label: 'Regular Cargo', desc: 'Ekspedisi Standard JNE/Sicepat (2-4 hari)', price: 15000 },
                { key: 'exp', label: 'Express Courier', desc: 'Pengiriman Sameday Gojek/Grab (6-12 jam)', price: 45000 },
                { key: 'next-day', label: 'Next-Day Express', desc: 'Kurir Kilat Satu Malam Sampai', price: 75000 }
              ].map((m) => (
                <div
                  key={m.key}
                  onClick={() => setShippingMethod(m.key as any)}
                  className={`border p-3 rounded-sm cursor-pointer transition-all flex flex-col justify-between ${shippingMethod === m.key ? 'border-[#2c1b47] bg-[#2c1b47]/5 ring-1 ring-[#2c1b47]' : 'border-gray-200 hover:border-brand/40 bg-white'}`}
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#1a102d]">{m.label}</p>
                    <p className="text-[10px] text-gray-400 leading-normal">{m.desc}</p>
                  </div>
                  <p className="text-xs font-bold text-brand mt-3 font-mono">
                    Rp {m.price.toLocaleString('id-ID')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY ORDER SUMMARY */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Coupon voucher coupon input */}
          <div className="bg-white border border-[#ECE8EC] rounded-sm p-5 shadow-sm space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-brand" />
              <span>Gunakan Kode Voucher</span>
            </h4>
            
            {!appliedCoupon ? (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  id="cart-coupon-input"
                  type="text"
                  placeholder="Ketik VERA10, SLOW20..."
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf9fb] border border-gray-200 rounded-sm font-sans uppercase font-bold text-center"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#2c1b47] hover:bg-black text-white text-[10px] uppercase tracking-widest font-bold transition-all shrink-0"
                >
                  Terapkan
                </button>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-sm text-xs flex items-center justify-between font-sans">
                <div>
                  <span className="font-bold">Kupon Aktif: {appliedCoupon.code}</span>
                  <p className="text-[10px] text-emerald-600 mt-0.5">
                    {appliedCoupon.type === 'percent' ? `Potongan Harga ${appliedCoupon.value}%` : `Potongan Harga Rp ${(appliedCoupon.value).toLocaleString('id-ID')}`}
                  </p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs hover:underline font-bold text-emerald-800 hover:text-rose-600"
                >
                  Hapus
                </button>
              </div>
            )}

            {couponError && <p className="text-[10px] text-rose-600 font-medium font-sans">{couponError}</p>}
            {couponSuccess && <p className="text-[10px] text-emerald-600 font-medium font-sans">{couponSuccess}</p>}
            
            <div className="text-[9px] text-gray-400 leading-normal font-sans">
              *Rekomendasi voucher: gunakan kupon <span className="font-bold">VERA10</span> (Diskon 10% minimal belanja Rp 1.000.000) atau <span className="font-bold">SLOW20</span> (Diskon 20% minimal belanja Rp 5.000.000).
            </div>
          </div>

          {/* Ringkasan Belanja Box */}
          <div className="bg-white border border-[#ECE8EC] rounded-sm p-6 shadow-sm space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3">
              Ringkasan Belanja
            </h4>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal Barang ({cart.length} item)</span>
                <span className="font-mono">Rp {priceStats.subtotal.toLocaleString('id-ID')}</span>
              </div>
              
              {priceStats.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Potongan Voucher</span>
                  <span className="font-mono">- Rp {priceStats.discount.toLocaleString('id-ID')}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Ongkos Kirim ({shippingMethod === 'reg' ? 'Regular' : 'Express'})</span>
                <span className="font-mono">Rp {shippingCost.toLocaleString('id-ID')}</span>
              </div>

              <div className="flex justify-between text-gray-500 items-center">
                <span className="flex items-center gap-1">
                  PPN Terkait (11%)
                  <Info className="w-3 h-3 text-gray-300" title="Pajak Pertambahan Nilai 11% sesuai regulasi Indonesia" />
                </span>
                <span className="font-mono">Rp {priceStats.tax.toLocaleString('id-ID')}</span>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-2 flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#1a102d] uppercase">Total Tagihan</span>
                <span className="text-lg font-bold text-[#2c1b47] font-mono">
                  Rp {priceStats.grandTotal.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Shopping terms seal */}
            <div className="bg-[#faf9fb] p-3 border border-gray-50 text-[10px] text-gray-400 flex items-center gap-2 font-sans">
              <ShieldCheck className="w-5 h-5 text-[#c3a875] shrink-0" />
              <span>Belanja Aman. Transaksi terlindungi oleh sistem enkripsi SSL VÉRA dan server Midtrans.</span>
            </div>

            <button
              id="cart-proceed-checkout"
              onClick={handleProceedToCheckout}
              className="w-full py-4 bg-[#2c1b47] hover:bg-[#1a102d] text-white text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-[#2c1b47]/10"
            >
              Lanjutkan Ke Pembayaran
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="cart-continue-shopping"
              onClick={() => navigateTo('shop')}
              className="w-full py-2.5 text-center text-[10px] text-brand uppercase tracking-widest font-bold hover:underline"
            >
              Kembali Belanja Koleksi
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
