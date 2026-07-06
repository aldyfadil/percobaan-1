import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { INDONESIA_REGIONS } from '../data';
import { PaymentModal } from './PaymentModal';
import { ShieldCheck, Info, MapPin, ChevronDown, Check } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { cart, currentUser, createOrder, clearCart, navigateTo, viewParams } = useStore();

  // Redirect to cart if empty
  useEffect(() => {
    if (cart.length === 0 && !viewParams.grandTotal) {
      navigateTo('cart');
    }
  }, [cart, navigateTo, viewParams]);

  // Read pricing parameters passed from cart view
  const stats = useMemo(() => {
    return {
      subtotal: viewParams.subtotal || 0,
      discount: viewParams.discount || 0,
      shippingCost: viewParams.shippingCost || 15000,
      tax: viewParams.tax || 0,
      grandTotal: viewParams.grandTotal || 0,
      shippingMethod: viewParams.shippingMethod || 'Regular Cargo',
      voucherCode: viewParams.voucherCode,
    };
  }, [viewParams]);

  // Form Fields
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState('');
  
  // Regional selector bindings
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Midtrans SNAP State
  const [isSnapOpen, setIsSnapOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<any>(null);

  // Filter lists for regions
  const citiesList = useMemo(() => {
    if (!selectedProvince) return [];
    return INDONESIA_REGIONS.cities[selectedProvince] || [];
  }, [selectedProvince]);

  const districtsList = useMemo(() => {
    if (!selectedCity) return [];
    return INDONESIA_REGIONS.districts[selectedCity] || [];
  }, [selectedCity]);

  // Select profile address preset
  const handleSelectAddressPreset = (addr: any) => {
    setFullName(addr.fullName);
    setPhone(addr.phone);
    setAddress(addr.address);
    setSelectedProvince(addr.province);
    
    // Quick timeout to sync city and district
    setTimeout(() => {
      setSelectedCity(addr.city);
      setTimeout(() => {
        setSelectedDistrict(addr.district);
        setPostalCode(addr.postalCode);
      }, 50);
    }, 50);
  };

  // Pre-load default address if available
  useEffect(() => {
    if (currentUser && currentUser.savedAddresses.length > 0) {
      const def = currentUser.savedAddresses.find(a => a.isDefault) || currentUser.savedAddresses[0];
      handleSelectAddressPreset(def);
    }
  }, [currentUser]);

  const handlePayNowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !address || !selectedProvince || !selectedCity || !selectedDistrict || !postalCode) {
      alert('Mohon lengkapi semua koordinat alamat pengiriman Anda.');
      return;
    }

    // Map cart items
    const orderItems = cart.map((item) => {
      const itemPrice = item.product.discount 
        ? item.product.price * (1 - item.product.discount / 100)
        : item.product.price;
      return {
        productId: item.product.id,
        name: item.product.name,
        price: itemPrice,
        quantity: item.quantity,
        selectedVariants: item.selectedVariants,
        image: item.product.images[0],
      };
    });

    const orderData = {
      customerName: fullName,
      email,
      phone,
      address: `${address}, ${selectedDistrict}, ${selectedCity}, ${selectedProvince}`,
      province: selectedProvince,
      city: selectedCity,
      district: selectedDistrict,
      postalCode,
      shippingMethod: stats.shippingMethod,
      shippingCost: stats.shippingCost,
      orderNotes: orderNotes || undefined,
      items: orderItems,
      subtotal: stats.subtotal,
      discount: stats.discount,
      voucherCode: stats.voucherCode,
      tax: stats.tax,
      grandTotal: stats.grandTotal,
      paymentMethod: 'Midtrans Snap',
    };

    // Create the order in global context
    const order = createOrder(orderData);
    setActiveOrder(order);
    
    // Open Midtrans Snap Popup immediately
    setIsSnapOpen(true);
  };

  const handlePaymentSuccess = () => {
    setIsSnapOpen(false);
    clearCart();
    navigateTo('account', { tab: 'orders', invoiceId: activeOrder?.id });
  };

  const handlePaymentClose = () => {
    setIsSnapOpen(false);
    // Keep order in "Waiting Payment" status so user can complete it later in their dashboard!
    clearCart();
    navigateTo('account', { tab: 'orders' });
  };

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24">
      {/* Header title */}
      <div className="bg-[#2c1b47]/5 py-8 px-6 border-b border-[#ECE8EC]">
        <div className="max-w-[1280px] mx-auto">
          <h1 className="text-2xl font-light tracking-tight text-[#1a102d]">Verifikasi Pengiriman & Pembayaran</h1>
          <p className="text-xs text-gray-400 mt-1">Lengkapi alamat kurasi Anda untuk memulai transaksi aman.</p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pt-10">
        <form onSubmit={handlePayNowSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: ADDRESS & CUSTOMER INFORMATION */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Address Presets if Logged In */}
            {currentUser && currentUser.savedAddresses.length > 0 && (
              <div className="bg-white border border-[#ECE8EC] p-5 rounded-sm shadow-sm space-y-3">
                <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand" />
                  <span>Gunakan Alamat Tersimpan Anda</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentUser.savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      onClick={() => handleSelectAddressPreset(addr)}
                      className="border p-3 rounded-sm cursor-pointer hover:border-brand transition-colors text-xs space-y-1 relative bg-gray-50/50"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-brand">{addr.label}</span>
                        {addr.isDefault && (
                          <span className="bg-[#2c1b47] text-white text-[8px] px-1.5 py-0.5 rounded-xs font-semibold">Utama</span>
                        )}
                      </div>
                      <p className="font-semibold text-gray-700">{addr.fullName} ({addr.phone})</p>
                      <p className="text-gray-500 leading-normal line-clamp-2">{addr.address}, {addr.district}, {addr.city}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Main Form Fields */}
            <div className="bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-5">
              <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 mb-2">
                1. Informasi Pembeli
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Nama Lengkap</label>
                  <input
                    id="chk-name-input"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Aldiansyah Fadilla"
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">No. Telepon / WhatsApp</label>
                  <input
                    id="chk-phone-input"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Alamat Email (Korespondensi Invoice)</label>
                <input
                  id="chk-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contoh: aldi.fadilla@gmail.com"
                  className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm"
                />
              </div>

              <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 pt-4 mb-2">
                2. Koordinat Alamat Pengiriman
              </h3>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Nama Jalan, Blok, & No. Rumah</label>
                <input
                  id="chk-address-input"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Contoh: Jl. Kemang Raya No. 12, Kebayoran Baru"
                  className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Province Selector */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Provinsi</label>
                  <select
                    id="chk-province-select"
                    required
                    value={selectedProvince}
                    onChange={(e) => {
                      setSelectedProvince(e.target.value);
                      setSelectedCity('');
                      setSelectedDistrict('');
                    }}
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm cursor-pointer"
                  >
                    <option value="">-- Pilih Provinsi --</option>
                    {INDONESIA_REGIONS.provinces.map((prov) => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                </div>

                {/* City Selector */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Kota / Kabupaten</label>
                  <select
                    id="chk-city-select"
                    required
                    disabled={!selectedProvince}
                    value={selectedCity}
                    onChange={(e) => {
                      setSelectedCity(e.target.value);
                      setSelectedDistrict('');
                    }}
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm cursor-pointer disabled:bg-gray-50 disabled:opacity-50"
                  >
                    <option value="">-- Pilih Kota --</option>
                    {citiesList.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* District Selector */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Kecamatan</label>
                  <select
                    id="chk-district-select"
                    required
                    disabled={!selectedCity}
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm cursor-pointer disabled:bg-gray-50 disabled:opacity-50"
                  >
                    <option value="">-- Pilih Kecamatan --</option>
                    {districtsList.map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>

                {/* Zipcode */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Kode Pos</label>
                  <input
                    id="chk-zipcode-input"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Contoh: 12110"
                    className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm font-mono"
                  />
                </div>
              </div>

              <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 pt-4 mb-2">
                3. Catatan Pesanan (Opsional)
              </h3>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">Catatan Khusus Pengiriman</label>
                <textarea
                  id="chk-notes-textarea"
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Contoh: Tolong titipkan di pos satpam depan rumah jika saya sedang tidak di tempat."
                  className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-sm font-sans"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: STICKY BASKET BREAKDOWN & PAYMENT SUBMIT */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Basket contents peek */}
            <div className="bg-white border border-[#ECE8EC] p-5 rounded-sm shadow-sm space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-2.5">
                Rincian Pesanan
              </h4>

              <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 pr-2">
                {cart.map((item) => {
                  const itemPrice = item.product.discount 
                    ? item.product.price * (1 - item.product.discount / 100)
                    : item.product.price;
                  return (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-8 h-10 object-cover bg-gray-50 border rounded-xs shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-gray-800 truncate">{item.product.name}</p>
                          <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-mono text-gray-700">
                        Rp {(itemPrice * item.quantity).toLocaleString('id-ID')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Prices Block */}
              <div className="border-t border-gray-100 pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal Belanja</span>
                  <span className="font-mono">Rp {stats.subtotal.toLocaleString('id-ID')}</span>
                </div>
                
                {stats.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Voucher ({stats.voucherCode})</span>
                    <span className="font-mono">- Rp {stats.discount.toLocaleString('id-ID')}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500">
                  <span>Ekspedisi ({stats.shippingMethod})</span>
                  <span className="font-mono">Rp {stats.shippingCost.toLocaleString('id-ID')}</span>
                </div>

                <div className="flex justify-between text-gray-500 items-center">
                  <span className="flex items-center gap-1">PPN 11%</span>
                  <span className="font-mono">Rp {stats.tax.toLocaleString('id-ID')}</span>
                </div>

                <div className="border-t border-gray-100 pt-3.5 mt-1.5 flex justify-between items-baseline">
                  <span className="text-xs font-bold text-[#1a102d] uppercase">Total Tagihan</span>
                  <span className="text-lg font-bold text-[#2c1b47] font-mono">
                    Rp {stats.grandTotal.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Secure Transaction Seal */}
              <div className="bg-[#faf9fb] p-3 border border-gray-50 text-[10px] text-gray-400 flex items-center gap-2 font-sans">
                <ShieldCheck className="w-5 h-5 text-[#c3a875] shrink-0" />
                <span>Teknologi Midtrans 3D-Secure mendeteksi dan melindungi transaksi Anda dari penyalahgunaan.</span>
              </div>

              {/* Pay trigger */}
              <button
                id="chk-submit-btn"
                type="submit"
                className="w-full py-4 bg-[#2c1b47] hover:bg-[#1a102d] text-white text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-lg shadow-[#2c1b47]/10"
              >
                Bayar Sekarang (Midtrans)
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* REAL-TIME SIMULATED MIDTRANS SNAP PAYMENT POPUP MODAL */}
      {isSnapOpen && activeOrder && (
        <PaymentModal
          order={activeOrder}
          onSuccess={handlePaymentSuccess}
          onClose={handlePaymentClose}
        />
      )}
    </div>
  );
};
