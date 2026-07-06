import { Product, Category, Brand, Coupon, Review, Banner } from './types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'scent',
    name: 'Scent Design',
    slug: 'scent-design',
    description: 'Olfactory architecture designed to redefine indoor atmospheric spaces.',
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'apparel',
    name: 'Slow Apparel',
    slug: 'slow-apparel',
    description: 'Unstructured tailoring, heavy organic weaves, and sustainable fiber sourcing.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'objects',
    name: 'Living Objects',
    slug: 'living-objects',
    description: 'Sculptural brassware, raw volcanic clay ceramics, and functional timepieces.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tech',
    name: 'Tactile Sound',
    slug: 'tactile-sound',
    description: 'Acoustic glass resonators and sound sculptures built for sensory environments.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
  },
];

export const MOCK_BRANDS: Brand[] = [
  {
    id: 'vera-atelier',
    name: 'VÉRA Atelier',
    slug: 'vera-atelier',
    description: 'The internal craft house of VÉRA, focusing on premium small-batch outputs.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'studio-monolith',
    name: 'Studio Monolith',
    slug: 'studio-monolith',
    description: 'Industrial design agency based in Copenhagen, handcrafting brass and volcanic stone objects.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'terra',
    name: 'Terra Ceramics',
    slug: 'terra-ceramics',
    description: 'A studio dedicated to hand-throwing kitchen and table accessories in black and volcanic clays.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'krono',
    name: 'Krono Lab',
    slug: 'krono-lab',
    description: 'A horizontal workshop manufacturing titanium and surgical steel minimalist wrist chronometers.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Nuit Sombre Eau de Parfum',
    brand: 'VÉRA Atelier',
    category: 'Scent Design',
    price: 2150000,
    discount: 10,
    rating: 4.9,
    reviewCount: 38,
    sku: 'VA-EDP-NS-100',
    stock: 14,
    description: 'An evocative olfactory narrative blending dark iris, scorched vetiver, rich birch tar, and black tea infusion.',
    longDescription: 'Nuit Sombre is a sensory study in shadow and elegance. Designed for longevity and personal atmospheric projection, it combines the earthy dampness of freshly cut grass and volcanic moss with sweet top notes of bergamot, leading down to a dry, smokey signature. Each bottle is sealed by hand in our local apothecary studio, numbered, and housed in an ultraviolet protective violet-glass bottle to preserve active botanical essences.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1fUoWQpsIIE6IcVbLLnpGCLfi_9lnNH6v',
      'https://lh3.googleusercontent.com/u/0/d/1pWw4knRTbyUzGpozDFuzsE9SWP2ojI8m',
    ],
    specifications: [
      { label: 'Volume', value: '100ml / 3.4 FL. OZ.' },
      { label: 'Type', value: 'Extrait de Parfum' },
      { label: 'Origin', value: 'Bespoke hand-pour, Grasse & Jakarta' },
      { label: 'Key Notes', value: 'Dark Iris, Vetiver, Smoky Black Tea, Birch Tar' },
      { label: 'Longevity', value: '8-10 Hours (Highly concentrated)' },
    ],
    variants: [
      { name: 'Concentration', options: ['Extrait 100ml', 'Travel Mist 15ml'] }
    ]
  },
  {
    id: 'p2',
    name: 'Santal Nobile Room Spray',
    brand: 'VÉRA Atelier',
    category: 'Scent Design',
    price: 950000,
    rating: 4.8,
    reviewCount: 52,
    sku: 'VA-RMS-SN-250',
    stock: 25,
    description: 'An atmospheric room mist composed of sustainably sourced premium Mysore sandalwood, cold-pressed cedar, and rich patchouli leaves.',
    longDescription: 'Santal Nobile is formulated to immediately alter the spatial resonance of your home or office. It opens with dry, woody accords before diffusing into a soft, velvety amber warmth that lingers on textiles. Unlike mass-market fragrances, we use zero synthetic propellants, carrying the organic oils in high-purity sugar cane ethanol.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1lEue3dW3SqUS5ZGjQYAi8cyPgKVVZXL5',
      'https://lh3.googleusercontent.com/u/0/d/14KuUGlbVvMtiKrw3VBDITkKBgK0VYaMA',
    ],
    specifications: [
      { label: 'Volume', value: '250ml' },
      { label: 'Vessel', value: 'Amber Apothecary Bottle with Trigger Spray' },
      { label: 'Key Notes', value: 'Mysore Sandalwood, Virginia Cedarwood, Patchouli, Dry Amber' },
      { label: 'Ingredients', value: '100% natural botanical oils, high-purity bio-ethanol' },
    ],
    variants: [
      { name: 'Bottle Size', options: ['Standard 250ml', 'Refill Flask 500ml'] }
    ]
  },
  {
    id: 'p3',
    name: 'Minoan Linen Lounge Kimono',
    brand: 'VÉRA Atelier',
    category: 'Slow Apparel',
    price: 2600000,
    discount: 15,
    rating: 4.7,
    reviewCount: 29,
    sku: 'VA-KIM-ML-01',
    stock: 8,
    description: 'An unstructured fluid robe crafted from heavy 280gsm hand-dyed organic flax linen, featuring relaxed kimono-cut sleeves and a wide sash belt.',
    longDescription: 'The Minoan Linen Kimono represents our philosophy of everyday comfort combined with strict architectural form. It is woven in small batches in Normandy, then washed repeatedly with volcanic pumice to soften the fibers while preserving the structural density of the flax weave. Over time, it softens and drapes to your movement, developing a unique personal texture.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1n-68eOKh24xFOTPv33fxfOeZ9tyJd5Iq',
      'https://lh3.googleusercontent.com/u/0/d/15tEB2fSd9bLmDb6ROWIUsF_4CqvmeNh4',
    ],
    specifications: [
      { label: 'Material', value: '100% Pure Organic Flax Linen (280 gsm)' },
      { label: 'Weave', value: 'Bespoke Belgian rustic weave' },
      { label: 'Dye', value: 'Non-toxic, hypoallergenic natural mineral pigment' },
      { label: 'Details', value: 'Concealed deep side-seam pockets, detachable 5cm wide belt' },
    ],
    variants: [
      { name: 'Size', options: ['I (XS-M)', 'II (L-XXL)'] },
      { name: 'Color', options: ['Natural Oatmeal', 'Midnight Obsidian', 'Tinted Plum'] }
    ]
  },
  {
    id: 'p4',
    name: 'Bespoke Plum Knit Cardigan',
    brand: 'VÉRA Atelier',
    category: 'Slow Apparel',
    price: 3100000,
    rating: 5.0,
    reviewCount: 19,
    sku: 'VA-KN-BPC-02',
    stock: 6,
    description: 'A chunky, incredibly soft, mid-weight mohair and organic merino wool blend cardigan, hand-dyed in our signature deep plum color.',
    longDescription: 'Knit by hand in West Java by an artisan collective, this piece requires 22 hours of meticulous manual work. Featuring a deep shawl collar, clean dropped-shoulders, and premium real horn buttons, its rich tone shifts beautifully from warm eggplant under direct sunlight to an elegant dark charcoal in ambient evening lights.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1VOnFKoOYU9hox7F-dlybzyLQfqmqqLiO',
      'https://lh3.googleusercontent.com/u/0/d/1GEiB2w6wHK7BoWfTHwosGFdZcVqFm4Cp',
    ],
    specifications: [
      { label: 'Composition', value: '55% Kid Mohair, 30% Fine Merino Wool, 15% Organic Silk' },
      { label: 'Buttons', value: 'Responsibly sourced dark buffalo horn' },
      { label: 'Texture', value: 'Plush, fuzzy, heavy-gauge cable texture' },
      { label: 'Care', value: 'Dry clean only, store flat to preserve structure' },
    ],
    variants: [
      { name: 'Size', options: ['Small', 'Medium', 'Large'] }
    ]
  },
  {
    id: 'p5',
    name: 'The No. 4 Brass Hourglass',
    brand: 'Studio Monolith',
    category: 'Living Objects',
    price: 1800000,
    rating: 4.9,
    reviewCount: 44,
    sku: 'SM-OBJ-BH-04',
    stock: 12,
    description: 'A striking desktop centerpiece milled from a solid cylinder of raw marine-grade brass, containing high-purity deep violet sand with a precise 30-minute cascade.',
    longDescription: 'Designed by Copenhagen-based Studio Monolith, the No. 4 is a poetic reminder of time\'s physical fluid transition. Uncoated and raw, the solid brass elements are designed to oxidize over months, developing an organic, unique dark brown patina customized to the touch and humidity of your local workspace.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1WQcSX_YVTOOWP2U5LrfVYq9tJcaJM8d2',
      'https://lh3.googleusercontent.com/u/0/d/1F5aaua3-IfQdKV1K8tA9U7HntOzoprq5',
    ],
    specifications: [
      { label: 'Material', value: 'Solid Marine Brass (C360), Hand-blown Borosilicate Glass' },
      { label: 'Duration', value: '30 Minutes (± 20 seconds accuracy)' },
      { label: 'Sand Type', value: 'Ultra-fine natural silica sand, tinted deep plum-violet' },
      { label: 'Weight', value: '780g (Heavily weighted base)' },
    ],
    variants: [
      { name: 'Finish', options: ['Raw Brass (Patina-ready)', 'Brushed Chrome'] }
    ]
  },
  {
    id: 'p6',
    name: 'Chronos Titanium Wrist Watch',
    brand: 'Krono Lab',
    category: 'Living Objects',
    price: 4800000,
    discount: 5,
    rating: 4.8,
    reviewCount: 22,
    sku: 'KL-WT-CH-TI',
    stock: 4,
    description: 'A hyper-minimalist wrist-watch built around a Grade 5 blasted titanium case, featuring a matte plum face and a customized Horween leather strap.',
    longDescription: 'The Chronos Titanium is engineered for modern purity. Driven by a precise Swiss Ronda Caliber 705 quartz movement, the watch contains zero branding on its dial face, representing ultimate luxury through quiet material execution. High-grade sapphire glass with double anti-reflective coating protects the hands from any glare.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1e5nwEOI0BWs0wv6EYWR5hmB-_A8J5UmT',
      'https://lh3.googleusercontent.com/u/0/d/15h7EAUp8oeByINgQgH5JLPVH8VEO1jkn',
    ],
    specifications: [
      { label: 'Case Material', value: 'Grade 5 Bead-Blasted Titanium' },
      { label: 'Movement', value: 'Swiss Made Ronda 705 Quartz (5 Jewels)' },
      { label: 'Glass', value: 'Scratch-resistant Sapphire Crystal' },
      { label: 'Water Resistance', value: '5 ATM (50 Meters)' },
      { label: 'Strap', value: '20mm Genuine Horween leather, deep violet-charcoal' },
    ],
    variants: [
      { name: 'Strap Style', options: ['Plum Horween Leather', 'Bead-blasted Titanium Mesh'] }
    ]
  },
  {
    id: 'p7',
    name: 'Earthenware Pour-Over Set',
    brand: 'Terra Ceramics',
    category: 'Living Objects',
    price: 1250000,
    rating: 4.6,
    reviewCount: 31,
    sku: 'TC-PO-SET-01',
    stock: 18,
    description: 'An organic 2-piece coffee dripper and matching thermal carafe set, hand-thrown using raw volcanic iron-bearing clay from Bandung.',
    longDescription: 'Terra Coffee set celebrates raw earthiness. Left unglazed on the exterior, the dry black clay texture interacts with your hands while keeping coffee hot. The interior is coated in a bespoke milky-plum crystalline glaze that offers a beautiful aesthetic contrast and ensures clean rinsing after every brew.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/1G-3xYF-RX8_W2dt65XcsZ8AsRGNxYr_D',
      'https://lh3.googleusercontent.com/u/0/d/1POxSFGSU6gNpRGwo0TOh2182k16pUV1X',
    ],
    specifications: [
      { label: 'Clay Base', value: 'Bandung high-iron volcanic stone-clay' },
      { label: 'Glaze', value: 'Food-safe internal plum crystalline ash glaze' },
      { label: 'Capacity', value: 'Carafe holds 550ml (Approx 2-3 cups)' },
      { label: 'Compatibility', value: 'Fits standard V60-02 paper filters' },
    ],
    variants: [
      { name: 'Clay Finish', options: ['Obsidian Clay', 'Speckled White Clay'] }
    ]
  },
  {
    id: 'p8',
    name: 'Aura Glass Sound Frame',
    brand: 'VÉRA Tech',
    category: 'Tactile Sound',
    price: 6500000,
    rating: 4.9,
    reviewCount: 16,
    sku: 'VT-SP-AGF-01',
    stock: 3,
    description: 'An acoustic work of art. A transparent, high-borosilicate glass acoustic resonator acting as a high-fidelity omnidirectional speaker.',
    longDescription: 'The Aura Sound Frame blends audiophile fidelity with sculpture. Utilizing advanced surface-resonance transducer technology, it turns its hand-blown glass frame into a beautiful, warm mechanical amplifier. No visible buttons or flashing screens - simply premium brass volume knobs on a solid plum anodized aluminum deck. Built-in Bluetooth 5.2 APTX ensures lossless, room-filling sound with a natural acoustic warmth.',
    images: [
      'https://lh3.googleusercontent.com/u/0/d/16jXLLg8AUDmN88hyCt4_6gJmo_USEDGt',
      'https://lh3.googleusercontent.com/u/0/d/16jXLLg8AUDmN88hyCt4_6gJmo_USEDGt',
    ],
    specifications: [
      { label: 'Amplification', value: '30W Class-D High-Resolution Amplifier' },
      { label: 'Transducer', value: 'Dual 20mm surface vibration transducers' },
      { label: 'Frequency Response', value: '45Hz - 22,000Hz' },
      { label: 'Connectivity', value: 'Bluetooth 5.2 APTX, 3.5mm Aux Line-In' },
      { label: 'Materials', value: 'Borosilicate Glass, Brushed Brass, Plum Anodized Aluminum' },
    ],
    variants: [
      { name: 'Acoustic Frame', options: ['Clear Glass Deck', 'Smoked Violet Glass Deck'] }
    ]
  },
];

export const MOCK_COUPONS: Coupon[] = [
  { code: 'VERA10', type: 'percent', value: 10, minPurchase: 1000000 },
  { code: 'SLOW20', type: 'percent', value: 20, minPurchase: 5000000 },
  { code: 'PLUMNEW', type: 'flat', value: 150000, minPurchase: 1200000 },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    userName: 'Kaelen Van Der Berg',
    rating: 5,
    comment: 'The dry-down of Nuit Sombre is pure poetry. It opens smoky but matures into a rich, sophisticated iris. A masterclass in luxury perfumery.',
    date: '2026-06-15',
  },
  {
    id: 'r2',
    productId: 'p1',
    userName: 'Amara Wijaya',
    rating: 5,
    comment: 'Luar biasa, tahan seharian penuh. Kemasannya sangat premium dengan balutan botol kaca tebal. Baunya tidak pasaran.',
    date: '2026-06-28',
  },
  {
    id: 'r3',
    productId: 'p3',
    userName: 'Isabella Tremblay',
    rating: 4,
    comment: 'Beautifully unstructured. The linen is heavy yet breathes so well. It hangs perfectly on the body.',
    date: '2026-05-12',
  },
  {
    id: 'r4',
    productId: 'p5',
    userName: 'Tariq Al-Mansoori',
    rating: 5,
    comment: 'An aesthetic anchor for my study desk. The brass is already starting to darken at the touch points, creating a unique patina.',
    date: '2026-06-20',
  },
  {
    id: 'r5',
    productId: 'p8',
    userName: 'Hiroshi Tanaka',
    rating: 5,
    comment: 'Perfect harmony of audio engineering and aesthetic sculpture. The warmth of the glass acoustics is perfect for ambient music.',
    date: '2026-07-02',
  },
];

export const MOCK_BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'The Atmospheric Study',
    subtitle: 'An exploration of dark iris, scorched woods, and sensory objects designed to anchor your living spaces.',
    tag: 'Collection 01',
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=1200&q=80',
    isActive: true,
  },
  {
    id: 'b2',
    title: 'Flax and Volcanic Dust',
    subtitle: 'Artisan cards, hand-woven linens, and clay drip vessels left untreated for a tactile human connection.',
    tag: 'Slow Philosophy',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80',
    isActive: true,
  },
];

export const MOCK_FAQ = [
  {
    question: 'How are VÉRA formulations sourced and crafted?',
    answer: 'All our scent profiles are hand-blended in small micro-batches of 200 bottles in Jakarta, using raw essential oils imported from historic distilleries in Grasse, France and sustainably sourced Indonesian botanicals.',
  },
  {
    question: 'Will raw brass develop patina and how do I care for it?',
    answer: 'Yes, our brass is deliberately left uncoated. It will naturally react to moisture and oil from your hands, developing a beautiful deep gold-brown antique patina. To restore its original mirror shine, you can polish it with standard brass cleaner.',
  },
  {
    question: 'Where do you ship from and what are the estimates?',
    answer: 'All products are wrapped by hand in our signature linen sheets and shipped directly from our Jakarta studio. Deliveries across major cities in Indonesia take 1-3 business days, while international shipping via DHL takes 4-7 days.',
  },
  {
    question: 'What is your return policy for delicate objects and scent?',
    answer: 'Due to their artisanal nature, we offer exchanges or full refunds on garments and objects within 14 days of delivery, provided they are in pristine condition. Fragrances are shipped with a complementary 2ml sample vial so you can test the scent before opening the sealed 100ml bottle.',
  },
];

export const MOCK_INSTAGRAM = [
  { id: 'ig1', url: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=400&q=80', tag: '@vera_atelier' },
  { id: 'ig2', url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=400&q=80', tag: '@vera_lifestyle' },
  { id: 'ig3', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80', tag: '@vera_objects' },
  { id: 'ig4', url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80', tag: '@vera_slow_living' },
  { id: 'ig5', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80', tag: '@vera_atelier' },
  { id: 'ig6', url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&q=80', tag: '@vera_sound' },
];

export const INDONESIA_REGIONS = {
  provinces: ['DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Banten', 'Bali', 'Sumatera Utara'],
  cities: {
    'DKI Jakarta': ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Jakarta Utara', 'Jakarta Timur'],
    'Jawa Barat': ['Bandung', 'Bogor', 'Bekasi', 'Depok', 'Tangerang Selatan'],
    'Jawa Tengah': ['Semarang', 'Surakarta', 'Yogyakarta'],
    'Jawa Timur': ['Surabaya', 'Malang', 'Sidoarjo'],
    'Banten': ['Tangerang', 'Serang', 'Cilegon'],
    'Bali': ['Denpasar', 'Badung', 'Ubud'],
    'Sumatera Utara': ['Medan', 'Binjai'],
  } as { [key: string]: string[] },
  districts: {
    'Jakarta Selatan': ['Kebayoran Baru', 'Kemang', 'Cilandak', 'Tebet', 'Setiabudi'],
    'Jakarta Pusat': ['Menteng', 'Tanah Abang', 'Gambir', 'Senen'],
    'Bandung': ['Dago', 'Ciumbuleuit', 'Lembang', 'Cibeunying', 'Cicendo'],
    'Surabaya': ['Gubeng', 'Wiyung', 'Tegalsari', 'Rungkut'],
    'Denpasar': ['Sanur', 'Denpasar Timur', 'Denpasar Barat'],
  } as { [key: string]: string[] }
};
