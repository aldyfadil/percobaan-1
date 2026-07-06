import React, { useState, useEffect } from 'react';
import { Order, PaymentStatus, OrderStatus } from '../types';
import { useStore } from '../context/StoreContext';
import { Check, X, Shield, CreditCard, RefreshCw, Smartphone, Copy, AlertCircle } from 'lucide-react';

interface PaymentModalProps {
  order: Order;
  onSuccess: () => void;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ order, onSuccess, onClose }) => {
  const { updateOrderPayment, updateOrderStatus } = useStore();
  const [selectedMethod, setSelectedMethod] = useState<string>('qris');
  const [copied, setCopied] = useState<boolean>(false);
  const [simulating, setSimulating] = useState<boolean>(false);

  // Credit Card Form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const handleCopyVa = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatePayment = (paymentStatus: PaymentStatus, orderStatus: OrderStatus) => {
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
      updateOrderPayment(order.id, paymentStatus);
      updateOrderStatus(order.id, orderStatus);
      
      if (paymentStatus === 'Paid') {
        onSuccess();
      } else {
        onClose();
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#1a102d]/60 backdrop-blur-xs"
      />

      {/* Main Snap Modal Container */}
      <div className="relative bg-white w-full max-w-2xl rounded-lg shadow-2xl border border-gray-100 flex flex-col md:flex-row overflow-hidden animate-fade-in font-sans">
        
        {/* LEFT SIDE: PAYMENT SELECTION PANELS */}
        <div className="w-full md:w-[45%] bg-[#faf9fb] border-r border-gray-100 p-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Midtrans Snap Branded Logo bar */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#4B8FF2] rounded-full" />
                <span className="w-2.5 h-2.5 bg-[#F23D3D] rounded-full" />
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-700">midtrans</span>
                <span className="text-[9px] bg-sky-100 text-sky-800 font-bold px-1.5 py-0.5 rounded-sm">SNAP</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-semibold">Total Tagihan</span>
              <p className="text-lg font-bold text-[#2c1b47] font-mono">
                Rp {order.grandTotal.toLocaleString('id-ID')}
              </p>
              <span className="text-[9px] text-gray-400 block font-mono">ID Transaksi: {order.id}</span>
            </div>

            {/* Methods Selection List */}
            <div className="space-y-1.5 pt-3">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Metode Bayar</span>
              
              {[
                { id: 'qris', label: 'QRIS / GoPay / ShopeePay', icon: Smartphone },
                { id: 'va', label: 'Virtual Account (VA)', icon: RefreshCw },
                { id: 'cc', label: 'Kartu Kredit / Debit', icon: CreditCard },
                { id: 'retail', label: 'Indomaret / Alfamart', icon: Shield }
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = selectedMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={`w-full p-2.5 rounded-sm border text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${isSelected ? 'border-[#2c1b47] bg-[#2c1b47]/5 text-[#2c1b47] shadow-xs' : 'border-gray-100 hover:border-gray-200 bg-white text-gray-600'}`}
                  >
                    <Icon className="w-4 h-4 text-brand shrink-0" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[9px] text-gray-400 flex items-center gap-1.5 pt-4 border-t border-gray-100">
            <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Koneksi Terenkripsi PCI-DSS Secure</span>
          </div>
        </div>

        {/* RIGHT SIDE: METHOD DETAILED DISPLAY */}
        <div className="flex-1 p-6 flex flex-col justify-between space-y-6">
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-gray-400 hover:text-black hover:bg-gray-50 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          {/* DYNAMIC SCREEN PREVIEWS */}
          <div className="flex-1 pt-4">
            
            {/* 1. QRIS Screen */}
            {selectedMethod === 'qris' && (
              <div className="space-y-4 text-center">
                <h4 className="text-xs font-bold text-gray-800">Pembayaran Instan QRIS</h4>
                <p className="text-[10px] text-gray-400">Pindai kode QRIS di bawah menggunakan GoPay, ShopeePay, OVO, Dana, atau BCA Mobile Anda.</p>
                
                {/* Simulated QR code box */}
                <div className="w-40 h-40 bg-white border-2 border-brand p-1.5 mx-auto rounded-sm flex items-center justify-center relative shadow-md">
                  <div className="absolute inset-0.5 border border-brand/20 pointer-events-none" />
                  {/* Visual simulated QR code with custom eggplant block and center square */}
                  <div className="w-full h-full bg-[#faf9fb] flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="grid grid-cols-4 gap-1.5 p-3 opacity-80">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className={`w-6 h-6 rounded-xs ${i % 3 === 0 || i === 0 || i === 15 ? 'bg-brand' : 'bg-gray-300'}`} />
                      ))}
                    </div>
                    {/* Tiny visual center logo */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-brand flex items-center justify-center font-bold text-[8px] text-brand uppercase rounded-xs">
                      VÉRA
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <span className="text-[9px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-bold font-mono">GO-PAY</span>
                  <span className="text-[9px] bg-orange-50 text-orange-700 px-2 py-0.5 rounded font-bold font-mono">SHOPEEPAY</span>
                  <span className="text-[9px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold font-mono">LINKAJA</span>
                </div>
              </div>
            )}

            {/* 2. Virtual Account */}
            {selectedMethod === 'va' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-800">Pembayaran Bank Virtual Account</h4>
                <p className="text-[10px] text-gray-400">Silakan lakukan transfer ke nomor Virtual Account di bawah:</p>
                
                <div className="space-y-3">
                  <div className="bg-[#faf9fb] border p-3 flex justify-between items-center rounded-sm">
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">BCA Virtual Account</span>
                      <span className="text-sm font-bold font-mono text-[#2c1b47]">80012089{order.id.split('-')[2]}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyVa(`80012089${order.id.split('-')[2]}`)}
                      className="p-1.5 hover:bg-gray-100 rounded text-brand font-bold text-[10px] uppercase flex items-center gap-1 border"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="bg-[#faf9fb] border p-3 flex justify-between items-center rounded-sm opacity-60">
                    <div>
                      <span className="text-[9px] text-gray-400 font-bold uppercase block">Mandiri Virtual Account</span>
                      <span className="text-xs font-bold font-mono text-gray-600">89022089{order.id.split('-')[2]}</span>
                    </div>
                    <span className="text-[9px] text-gray-400">Inaktif</span>
                  </div>
                </div>

                <div className="text-[10px] text-gray-400 leading-normal font-sans">
                  <strong>Petunjuk transfer:</strong> Masuk ke m-BCA {`->`} m-Transfer {`->`} BCA Virtual Account {`->`} Masukkan nomor di atas {`->`} Selesaikan pembayaran.
                </div>
              </div>
            )}

            {/* 3. Credit Card */}
            {selectedMethod === 'cc' && (
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-gray-800">Kartu Kredit / Debit Online</h4>
                
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Nomor Kartu Kredit</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                      className="w-full text-xs p-2 bg-[#faf9fb] border rounded-sm font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Masa Berlaku</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                        className="w-full text-xs p-2 bg-[#faf9fb] border rounded-sm font-mono text-center"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">CVV</label>
                      <input
                        type="password"
                        placeholder="***"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        className="w-full text-xs p-2 bg-[#faf9fb] border rounded-sm font-mono text-center"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-[9px] text-gray-400">Format visa, mastercard, jcb, dan amex didukung oleh gateway keamanan SSL.</p>
              </div>
            )}

            {/* 4. Retail Store */}
            {selectedMethod === 'retail' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-800">Gerai Ritel Indomaret / Alfamart</h4>
                <p className="text-[10px] text-gray-400">Kunjungi kasir gerai ritel terdekat dan tunjukkan kode pembayaran di bawah:</p>
                
                <div className="bg-brand/5 border border-brand/10 p-4 text-center rounded-sm space-y-1">
                  <span className="text-[9px] text-brand font-bold uppercase tracking-wider block">KODE BAYAR GERAI</span>
                  <span className="text-lg font-mono font-bold text-brand">VERA-783100234</span>
                  <p className="text-[10px] text-gray-400">Batas Waktu Pembayaran: 24 Jam</p>
                </div>

                <div className="text-[10px] text-gray-400 leading-normal font-sans">
                  <strong>Cara Pembayaran:</strong> Tunjukkan kode kepada kasir {`->`} Sampaikan ingin melakukan pembayaran merchant Midtrans VÉRA {`->`} Bayar tunai atau non-tunai {`->`} Simpan struk bukti pembayaran.
                </div>
              </div>
            )}

          </div>

          {/* SANDBOX GATEWAYS: SIMULATE STATUS FLOW */}
          <div className="bg-[#2c1b47]/5 p-4 rounded-sm border border-[#2c1b47]/10 space-y-3">
            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-[#2c1b47] tracking-wider">
              <AlertCircle className="w-3.5 h-3.5 text-[#c3a875]" />
              <span>Sandbox Simulator Kontrol (Penting untuk Demo)</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={simulating}
                onClick={() => handleSimulatePayment('Paid', 'Paid')}
                className="py-2 px-1 text-[9px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase rounded-sm transition-all text-center flex items-center justify-center gap-1"
              >
                {simulating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                <span>Sukses (Paid)</span>
              </button>
              
              <button
                type="button"
                disabled={simulating}
                onClick={() => handleSimulatePayment('Pending', 'Waiting Payment')}
                className="py-2 px-1 text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-bold uppercase rounded-sm transition-all text-center flex items-center justify-center gap-1"
              >
                {simulating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Smartphone className="w-3 h-3" />}
                <span>Pending (VA)</span>
              </button>

              <button
                type="button"
                disabled={simulating}
                onClick={() => handleSimulatePayment('Failed', 'Cancelled')}
                className="py-2 px-1 text-[9px] bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase rounded-sm transition-all text-center flex items-center justify-center gap-1"
              >
                {simulating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                <span>Gagal (Fail)</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
