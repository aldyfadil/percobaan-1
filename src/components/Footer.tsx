import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#1a102d] text-[#ECE8EC] pt-16 pb-8 px-6 border-t border-[#2c1b47]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Brand Narrative */}
        <div className="md:col-span-4 space-y-6">
          <h2 className="text-xl font-bold tracking-[0.25em] text-white">VÉRA</h2>
          <p className="text-xs text-[#a094b8] leading-relaxed max-w-sm">
            Sebuah studi dalam materialitas, wewangian aromatik, dan siluet abadi. Kami percaya pada produk-produk yang dibuat secara perlahan oleh tangan manusia, bertekstur, dan matang secara indah seiring waktu.
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#c3a875]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Indonesian Craft House</span>
          </div>
        </div>

        {/* Categories navigation */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white font-bold">Kategori</h4>
          <ul className="space-y-2 text-xs text-[#a094b8]">
            <li>
              <button onClick={() => navigateTo('shop', { category: 'Scent Design' })} className="hover:text-white hover:underline transition-colors">
                Scent Design
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop', { category: 'Slow Apparel' })} className="hover:text-white hover:underline transition-colors">
                Slow Apparel
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop', { category: 'Living Objects' })} className="hover:text-white hover:underline transition-colors">
                Living Objects
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop', { category: 'Tactile Sound' })} className="hover:text-white hover:underline transition-colors">
                Tactile Sound
              </button>
            </li>
          </ul>
        </div>

        {/* Assistance / Support */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white font-bold">Bantuan</h4>
          <ul className="space-y-2 text-xs text-[#a094b8]">
            <li>
              <button onClick={() => navigateTo('home', { scrollTo: 'faq' })} className="hover:text-white hover:underline transition-colors">
                FAQ
              </button>
            </li>
            <li>
              <span className="cursor-not-allowed opacity-50">Kebijakan Pengembalian</span>
            </li>
            <li>
              <span className="cursor-not-allowed opacity-50">Lacak Pengiriman</span>
            </li>
            <li>
              <span className="cursor-not-allowed opacity-50">Kebijakan Privasi</span>
            </li>
          </ul>
        </div>

        {/* Editorial Newsletter */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-white font-bold">Jurnal VÉRA</h4>
          <p className="text-xs text-[#a094b8] leading-relaxed">
            Dapatkan esai kurasi bulanan mengenai desain minimal, rilis aroma musiman terbaru, dan peluncuran produk edisi terbatas.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex items-center border-b border-[#4c3275] pb-1.5 pt-1">
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Alamat email Anda..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-none text-xs w-full text-white placeholder-[#6d5b91] focus:ring-0 focus:outline-none focus:border-transparent pr-2"
            />
            <button type="submit" className="text-white hover:text-[#c3a875] transition-colors p-1">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {subscribed && (
            <p className="text-[11px] text-[#c3a875] font-sans italic">
              Terima kasih. Anda telah terdaftar dalam korespondensi kami.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto mt-12 pt-6 border-t border-[#2c1b47]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#6d5b91] tracking-wider uppercase">
        <div>
          © 2026 VÉRA Atelier. Hak Cipta Dilindungi.
        </div>
        <div className="flex gap-4">
          <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
          <span className="hover:text-white transition-colors cursor-pointer font-sans">Pinterest</span>
          <span className="hover:text-white transition-colors cursor-pointer">Journal</span>
        </div>
        <div>
          Curated by Senior Design Team
        </div>
      </div>
    </footer>
  );
};
