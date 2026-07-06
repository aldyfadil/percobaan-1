import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, OrderStatus, PaymentStatus } from '../types';
import { BarChart3, Package, ShoppingCart, Users, Tag, Star, ArrowUpRight, TrendingUp, Sparkles, Check, Edit, Plus, Truck, X } from 'lucide-react';

export const AdminView: React.FC = () => {
  const { 
    products, 
    setProducts, 
    orders, 
    updateOrderStatus, 
    updateOrderPayment, 
    updateOrderTracking, 
    coupons, 
    addCoupon, 
    reviews 
  } = useStore();

  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'products' | 'orders' | 'coupons' | 'reviews'>('analytics');

  // Product edit state
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);
  const [editPrice, setEditPrice] = useState<number>(0);

  // Coupon creator state
  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState<'percent' | 'flat'>('percent');
  const [couponValue, setCouponValue] = useState(10);
  const [couponMin, setCouponMin] = useState(1000000);
  const [couponSuccess, setCouponSuccess] = useState(false);

  // Tracking edit state
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [editTrackingNum, setEditTrackingNum] = useState('');

  // 1. Analytical aggregations
  const analyticsStats = useMemo(() => {
    // Total gross revenue (sum of grandTotals of all PAID orders)
    const paidOrders = orders.filter(o => o.paymentStatus === 'Paid');
    const grossRevenue = paidOrders.reduce((acc, o) => acc + o.grandTotal, 0);
    const orderCount = orders.length;
    const paidOrderCount = paidOrders.length;
    
    // Total units sold across paid orders
    const totalUnitsSold = paidOrders.reduce((acc, o) => {
      return acc + o.items.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);

    // Active client size (unique customer emails)
    const uniqueEmails = new Set(orders.map(o => o.email.toLowerCase()));
    const clientCount = uniqueEmails.size;

    return { grossRevenue, orderCount, paidOrderCount, totalUnitsSold, clientCount };
  }, [orders]);

  const handleUpdateProduct = (prodId: string) => {
    setProducts((prev) => {
      const updated = prev.map((p) => {
        if (p.id === prodId) {
          return { ...p, stock: editStock, price: editPrice };
        }
        return p;
      });
      return updated;
    });
    setEditingProdId(null);
  };

  const handleCreateCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    addCoupon({
      code: couponCode.trim().toUpperCase(),
      type: couponType,
      value: couponValue,
      minPurchase: couponMin,
    });

    setCouponCode('');
    setCouponSuccess(true);
    setTimeout(() => setCouponSuccess(false), 4000);
  };

  const handleUpdateTrackingSubmit = (orderId: string) => {
    updateOrderTracking(orderId, editTrackingNum);
    setEditingOrderId(null);
    setEditTrackingNum('');
  };

  return (
    <div className="bg-[#faf9fb] min-h-screen text-[#1a102d] pb-24">
      {/* Admin Title bar Banner */}
      <div className="bg-[#1a102d] text-white py-12 px-6 border-b border-[#2c1b47]">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#c3a875] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sistem Manajemen VÉRA Backoffice</span>
            </div>
            <h1 className="text-3xl font-light tracking-tight text-white">Panel Dashboard Administrator</h1>
            <p className="text-xs text-gray-400">Kelola inventori produk, kontrol transaksi, moderasi kupon, dan pantau grafik analitik secara real-time.</p>
          </div>

          {/* Sub Navigation Strip inside admin portal */}
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 p-1.5 rounded border border-white/15">
            {[
              { id: 'analytics', label: 'Grafik Analitik', icon: BarChart3 },
              { id: 'products', label: 'Stok Produk', icon: Package },
              { id: 'orders', label: 'Pesanan Masuk', icon: ShoppingCart },
              { id: 'coupons', label: 'Kupon Voucher', icon: Tag },
              { id: 'reviews', label: 'Ulasan Pembeli', icon: Star }
            ].map((sub) => {
              const Icon = sub.icon;
              const isSel = activeSubTab === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubTab(sub.id as any)}
                  className={`px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${isSel ? 'bg-[#c3a875] text-[#1a102d] shadow-sm' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 pt-10">
        
        {/* TAB A: GRAPHICAL REVENUE ANALYTICS */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-8 animate-fade-in">
            {/* Statistics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Bruto Pendapatan (Lunas)', value: `Rp ${(analyticsStats.grossRevenue).toLocaleString('id-ID')}`, desc: `Dari total ${analyticsStats.paidOrderCount} order yang sukses dibayar`, trend: '12%', color: 'border-emerald-500' },
                { label: 'Volume Pesanan Masuk', value: `${analyticsStats.orderCount} Transaksi`, desc: 'Semua status transaksi (Paid & Unpaid)', trend: '8%', color: 'border-brand' },
                { label: 'Total Benda Terjual', value: `${analyticsStats.totalUnitsSold} Unit`, desc: 'Jumlah barang dari order berstatus lunas', trend: '15%', color: 'border-purple-500' },
                { label: 'Kolektor Aktif', value: `${analyticsStats.clientCount} Nasabah`, desc: 'Pelanggan dengan alamat korespondensi terdaftar', trend: '5%', color: 'border-amber-500' }
              ].map((card, idx) => (
                <div key={idx} className={`bg-white border-l-4 ${card.color} border-y border-r border-gray-100 p-5 rounded-sm shadow-xs space-y-2`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{card.label}</span>
                    <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" />
                      +{card.trend}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-mono text-[#1a102d]">{card.value}</h3>
                  <p className="text-[10px] text-gray-400 leading-normal">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Custom Responsive SVG Charting Engine (Nothing Minimal style) */}
            <div className="bg-white border border-[#ECE8EC] rounded-sm p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#1a102d] font-bold">Trend Pendapatan Kuartal II</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5 font-sans">Kurva representasi grafis nilai IDR dalam jutaan rupiah.</p>
                </div>
                <div className="flex gap-4 text-[10px] font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-brand rounded-full" /> Pendapatan Bruto</span>
                </div>
              </div>

              {/* Handcrafted minimal SVG Chart - Avoids complex dependencies */}
              <div className="w-full aspect-[21/9] bg-[#faf9fb] rounded-sm relative p-4 flex items-end">
                {/* SVG Curves */}
                <svg className="w-full h-full absolute inset-0 p-8" viewBox="0 0 600 200" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="#f0ebf0" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#f0ebf0" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="#f0ebf0" strokeWidth="1" strokeDasharray="4 4" />
                  
                  {/* Spline Path */}
                  <path
                    d="M 20,180 Q 110,130 200,110 T 380,60 T 560,30"
                    fill="none"
                    stroke="#2c1b47"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Nodes points */}
                  <circle cx="20" cy="180" r="5" fill="#c3a875" stroke="#fff" strokeWidth="1.5" />
                  <circle cx="200" cy="110" r="5" fill="#2c1b47" stroke="#fff" strokeWidth="1.5" />
                  <circle cx="380" cy="60" r="5" fill="#2c1b47" stroke="#fff" strokeWidth="1.5" />
                  <circle cx="560" cy="30" r="6" fill="#c3a875" stroke="#fff" strokeWidth="2" />
                </svg>

                {/* X Axis Coordinates labels */}
                <div className="absolute inset-x-8 bottom-1 flex justify-between text-[8px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                  <span>Maret (Rp 3.5M)</span>
                  <span>April (Rp 4.8M)</span>
                  <span>Mei (Rp 6.2M)</span>
                  <span>Juni (Rp 8.5M)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB B: PRODUCT INVENTORY MANAGER */}
        {activeSubTab === 'products' && (
          <div className="bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-6 animate-fade-in">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 mb-4">
              Daftar Stok & Inventori Produk
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#faf9fb] text-[8px] text-gray-400 uppercase tracking-widest border-b font-bold">
                  <tr>
                    <th className="p-3">Nama Produk / SKU</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Harga Studio</th>
                    <th className="p-3 text-center">Stok</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => {
                    const isEditing = editingProdId === p.id;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50/50">
                        <td className="p-3 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-8 h-10 object-cover bg-gray-50 border rounded-xs" />
                          <div>
                            <p className="font-bold text-[#1a102d]">{p.name}</p>
                            <p className="text-[10px] text-gray-400 font-mono">{p.sku}</p>
                          </div>
                        </td>
                        <td className="p-3 text-gray-500 font-medium">{p.category}</td>
                        
                        {/* Price and Stock editing layout */}
                        <td className="p-3 font-mono font-medium text-gray-700">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(Number(e.target.value))}
                              className="w-24 p-1 border rounded bg-white text-xs text-right font-mono font-bold"
                            />
                          ) : (
                            `Rp ${p.price.toLocaleString('id-ID')}`
                          )}
                        </td>
                        
                        <td className="p-3 text-center">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editStock}
                              onChange={(e) => setEditStock(Number(e.target.value))}
                              className="w-14 p-1 border rounded bg-white text-xs text-center font-mono font-bold"
                            />
                          ) : (
                            <span className={`px-2 py-0.5 rounded-xs font-bold font-mono ${p.stock <= 5 ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                              {p.stock} Unit
                            </span>
                          )}
                        </td>

                        <td className="p-3 text-right">
                          {isEditing ? (
                            <div className="flex gap-1.5 justify-end">
                              <button
                                onClick={() => handleUpdateProduct(p.id)}
                                className="px-2 py-1 bg-emerald-600 text-white hover:bg-emerald-700 rounded-sm font-bold uppercase text-[9px]"
                              >
                                Simpan
                              </button>
                              <button
                                onClick={() => setEditingProdId(null)}
                                className="px-2 py-1 bg-gray-200 text-gray-600 hover:bg-gray-300 rounded-sm font-bold uppercase text-[9px]"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingProdId(p.id);
                                setEditStock(p.stock);
                                setEditPrice(p.price);
                              }}
                              className="p-1.5 border border-gray-200 text-gray-500 hover:border-brand hover:text-brand rounded-sm"
                              title="Sunting inventori"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB C: INCOMING ORDERS CONTROLLER */}
        {activeSubTab === 'orders' && (
          <div className="bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-6 animate-fade-in">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 mb-4">
              Pengawasan Pesanan Masuk ({orders.length})
            </h3>

            <div className="space-y-6">
              {orders.map((ord) => (
                <div key={ord.id} className="border border-gray-100 rounded-sm p-5 space-y-4 bg-gray-50/10">
                  
                  {/* Order header metrics */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-3 text-xs">
                    <div>
                      <span className="font-bold text-[#1a102d] font-mono">{ord.id}</span>
                      <p className="text-[10px] text-gray-400 mt-0.5">{ord.customerName} ({ord.email})</p>
                    </div>

                    {/* Interactive state modifiers */}
                    <div className="flex flex-wrap gap-3 items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Bayar:</span>
                        <select
                          id={`admin-payment-status-${ord.id}`}
                          value={ord.paymentStatus}
                          onChange={(e) => updateOrderPayment(ord.id, e.target.value as PaymentStatus)}
                          className="bg-white border rounded-sm p-1 text-[10px] font-bold uppercase text-[#2c1b47] cursor-pointer"
                        >
                          <option value="Unpaid">Belum Bayar (Unpaid)</option>
                          <option value="Pending">Tertunda (Pending)</option>
                          <option value="Paid">Lunas (Paid)</option>
                          <option value="Failed">Gagal (Failed)</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Kurir:</span>
                        <select
                          id={`admin-order-status-${ord.id}`}
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                          className="bg-white border rounded-sm p-1 text-[10px] font-bold uppercase text-brand cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Waiting Payment">Waiting Payment</option>
                          <option value="Paid">Paid</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Refund">Refund</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Items previews list */}
                  <div className="space-y-2">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-xs font-medium">
                        <span className="text-gray-600">{it.name} x {it.quantity}</span>
                        <span className="font-mono text-gray-500">Rp {(it.price * it.quantity).toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tracking number and total row */}
                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4 text-xs">
                    
                    {/* Resi Editor */}
                    <div className="flex items-center gap-2">
                      {editingOrderId === ord.id ? (
                        <div className="flex gap-1.5">
                          <input
                            id={`admin-tracking-input-${ord.id}`}
                            type="text"
                            value={editTrackingNum}
                            onChange={(e) => setEditTrackingNum(e.target.value)}
                            placeholder="Nomor Resi Baru..."
                            className="p-1 border rounded bg-white text-[10px] font-mono w-44"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateTrackingSubmit(ord.id)}
                            className="px-2 py-1 bg-brand text-white font-bold uppercase text-[9px] rounded-xs"
                          >
                            Set
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingOrderId(null)}
                            className="px-2 py-1 bg-gray-200 text-gray-600 font-bold uppercase text-[9px] rounded-xs"
                          >
                            X
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400 font-mono">
                            No. Resi: <strong className="text-gray-700">{ord.trackingNumber || 'Belum diatur'}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingOrderId(ord.id);
                              setEditTrackingNum(ord.trackingNumber || '');
                            }}
                            className="p-1 text-[#2c1b47] hover:underline text-[9px] uppercase tracking-wider font-bold"
                          >
                            [Edit Resi]
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="font-mono font-bold text-sm text-[#2c1b47] ml-auto">
                      Total: Rp {ord.grandTotal.toLocaleString('id-ID')}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB D: ACTIVE COUPONS MAKER */}
        {activeSubTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            {/* Create form */}
            <div className="lg:col-span-5 bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3">
                Buat Voucher Baru
              </h3>

              <form onSubmit={handleCreateCouponSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Kode Kupon (Huruf Besar)</label>
                  <input
                    id="admin-coupon-code"
                    type="text"
                    required
                    placeholder="Contoh: ALDI30"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="w-full p-2.5 bg-[#faf9fb] border border-gray-200 rounded-sm font-mono font-bold text-center"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Tipe Diskon</label>
                    <select
                      id="admin-coupon-type"
                      value={couponType}
                      onChange={(e) => setCouponType(e.target.value as any)}
                      className="w-full p-2.5 bg-[#faf9fb] border border-gray-200 rounded-sm cursor-pointer"
                    >
                      <option value="percent">Persentase (%)</option>
                      <option value="flat">Nominal Tetap (IDR)</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Nilai Diskon</label>
                    <input
                      id="admin-coupon-value"
                      type="number"
                      required
                      value={couponValue}
                      onChange={(e) => setCouponValue(Number(e.target.value))}
                      className="w-full p-2.5 bg-[#faf9fb] border border-gray-200 rounded-sm font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Minimal Belanja (IDR)</label>
                  <input
                    id="admin-coupon-min"
                    type="number"
                    required
                    value={couponMin}
                    onChange={(e) => setCouponMin(Number(e.target.value))}
                    className="w-full p-2.5 bg-[#faf9fb] border border-gray-200 rounded-sm font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#2c1b47] hover:bg-black text-white text-xs uppercase tracking-widest font-bold rounded-xs transition-colors"
                >
                  Rilis Voucher Kupon
                </button>
              </form>

              {couponSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-sm border border-emerald-100 font-sans italic flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Kupon baru berhasil dirilis dan siap digunakan di tas belanja oleh pembeli!</span>
                </div>
              )}
            </div>

            {/* List active coupons */}
            <div className="lg:col-span-7 bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3">
                Daftar Voucher Rilis Aktif
              </h3>

              <div className="divide-y text-xs">
                {coupons.map((c) => (
                  <div key={c.code} className="py-3 flex items-center justify-between">
                    <div>
                      <strong className="text-brand text-xs font-mono">{c.code}</strong>
                      <p className="text-[10px] text-gray-400">
                        {c.type === 'percent' ? `Potongan ${c.value}%` : `Potongan Rp ${c.value.toLocaleString('id-ID')}`}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Min. Belanja</span>
                      <span className="font-mono font-semibold">Rp {c.minPurchase.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB E: REVIEWS MODERATION PANEL */}
        {activeSubTab === 'reviews' && (
          <div className="bg-white border border-[#ECE8EC] p-6 rounded-sm shadow-sm space-y-4 animate-fade-in">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#1a102d] border-b border-gray-100 pb-3 mb-4">
              Pengawasan Ulasan Pembeli ({reviews.length})
            </h3>

            <div className="divide-y divide-gray-100">
              {reviews.map((rev) => (
                <div key={rev.id} className="py-4 first:pt-0 last:pb-0 text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <strong className="text-[#1a102d]">{rev.userName}</strong>
                      <div className="flex text-amber-500 gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">ID: {rev.id}</span>
                  </div>
                  
                  <p className="text-gray-500 italic pr-6 leading-relaxed">
                    "{rev.comment}"
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[10px] text-gray-400 font-medium">
                    <span>Tertaut ke Product ID: <strong>{rev.productId}</strong></span>
                    <span className="text-emerald-600 font-bold flex items-center gap-1 uppercase tracking-wider text-[9px]">
                      <Check className="w-3.5 h-3.5" /> Ditayangkan (Live)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
