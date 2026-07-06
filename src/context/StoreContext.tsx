import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon, UserProfile, Review, SavedAddress, OrderStatus, PaymentStatus } from '../types';
import { MOCK_PRODUCTS, MOCK_COUPONS, MOCK_REVIEWS } from '../data';

interface StoreContextType {
  // Navigation / Router State
  currentView: string;
  viewParams: { [key: string]: any };
  navigateTo: (view: string, params?: { [key: string]: any }) => void;
  
  // Products & Reviews
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  reviews: Review[];
  addReview: (productId: string, userName: string, rating: number, comment: string) => void;
  recentlyViewed: string[];
  addToRecentlyViewed: (productId: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, selectedVariants: { [key: string]: string }) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQty: (cartItemId: string, qty: number) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // User Auth
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  loginUser: (email: string) => boolean;
  registerUser: (name: string, email: string, phone: string) => void;
  logoutUser: () => void;
  addAddress: (address: Omit<SavedAddress, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'status' | 'paymentStatus' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderPayment: (orderId: string, paymentStatus: PaymentStatus) => void;
  updateOrderTracking: (orderId: string, trackingNum: string) => void;

  // Admin Custom Actions
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation Router
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<{ [key: string]: any }>({});

  const navigateTo = (view: string, params: { [key: string]: any } = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Products and Reviews
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vera_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('vera_reviews');
    return saved ? JSON.parse(saved) : MOCK_REVIEWS;
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('vera_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      const updated = [productId, ...filtered].slice(0, 5); // keep last 5
      localStorage.setItem('vera_recently_viewed', JSON.stringify(updated));
      return updated;
    });
  };

  const addReview = (productId: string, userName: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => {
      const updated = [newReview, ...prev];
      localStorage.setItem('vera_reviews', JSON.stringify(updated));
      return updated;
    });
  };

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('vera_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const addToCart = (product: Product, quantity: number, selectedVariants: { [key: string]: string }) => {
    setCart((prev) => {
      // Create a unique key for product id + variant values
      const variantKey = Object.values(selectedVariants).sort().join('-');
      const cartItemId = `${product.id}-${variantKey}`;
      
      const existingIdx = prev.findIndex((item) => item.id === cartItemId);
      let updated: CartItem[];
      
      if (existingIdx > -1) {
        updated = [...prev];
        updated[existingIdx].quantity += quantity;
      } else {
        updated = [...prev, { id: cartItemId, product, quantity, selectedVariants }];
      }
      localStorage.setItem('vera_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.id !== cartItemId);
      localStorage.setItem('vera_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const updateCartQty = (cartItemId: string, qty: number) => {
    setCart((prev) => {
      const updated = prev.map((item) => {
        if (item.id === cartItemId) {
          return { ...item, quantity: Math.max(1, qty) };
        }
        return item;
      });
      localStorage.setItem('vera_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    localStorage.removeItem('vera_cart');
  };

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('vera_coupons');
    return saved ? JSON.parse(saved) : MOCK_COUPONS;
  });

  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => {
      const updated = [...prev, coupon];
      localStorage.setItem('vera_coupons', JSON.stringify(updated));
      return updated;
    });
  };

  const applyCouponCode = (code: string) => {
    const found = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      return { success: false, message: 'Voucher tidak valid.' };
    }
    
    // Calculate subtotal
    const subtotal = cart.reduce((acc, item) => {
      const itemPrice = item.product.discount 
        ? item.product.price * (1 - item.product.discount / 100)
        : item.product.price;
      return acc + itemPrice * item.quantity;
    }, 0);

    if (subtotal < found.minPurchase) {
      return { 
        success: false, 
        message: `Minimal belanja untuk menggunakan voucher ini adalah Rp ${(found.minPurchase).toLocaleString('id-ID')}` 
      };
    }

    setAppliedCoupon(found);
    return { success: true, message: 'Voucher berhasil digunakan.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('vera_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const updated = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      localStorage.setItem('vera_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  // User Auth & Addresses
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('vera_user');
    if (saved) return JSON.parse(saved);
    // Seed with a default luxury shopper account
    return {
      id: 'usr-001',
      name: 'Adelia Puspita',
      email: 'adelia.puspita@luxury.id',
      phone: '081234567890',
      savedAddresses: [
        {
          id: 'addr-1',
          label: 'Rumah Utama',
          fullName: 'Adelia Puspita',
          phone: '081234567890',
          address: 'Jl. Senopati No. 42, Kebayoran Baru',
          province: 'DKI Jakarta',
          city: 'Jakarta Selatan',
          district: 'Kebayoran Baru',
          postalCode: '12110',
          isDefault: true,
        },
        {
          id: 'addr-2',
          label: 'Studio Kerja',
          fullName: 'Adelia Puspita',
          phone: '081234567890',
          address: 'Gedung Monolith Suite 4B, Jl. Menteng Raya No. 12',
          province: 'DKI Jakarta',
          city: 'Jakarta Pusat',
          district: 'Menteng',
          postalCode: '10310',
          isDefault: false,
        }
      ]
    };
  });

  const loginUser = (email: string) => {
    // Basic auto-auth to allow testing: if email matches our seeded or any email, log them in
    if (email.includes('@')) {
      const profile: UserProfile = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
        email: email,
        phone: '081122334455',
        savedAddresses: []
      };
      setCurrentUser(profile);
      localStorage.setItem('vera_user', JSON.stringify(profile));
      return true;
    }
    return false;
  };

  const registerUser = (name: string, email: string, phone: string) => {
    const profile: UserProfile = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      savedAddresses: []
    };
    setCurrentUser(profile);
    localStorage.setItem('vera_user', JSON.stringify(profile));
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('vera_user');
    navigateTo('home');
  };

  const addAddress = (addr: Omit<SavedAddress, 'id'>) => {
    if (!currentUser) return;
    const newAddress: SavedAddress = {
      ...addr,
      id: `addr-${Date.now()}`,
    };
    
    let updatedAddresses = [...currentUser.savedAddresses];
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddress);
    
    const updatedUser = { ...currentUser, savedAddresses: updatedAddresses };
    setCurrentUser(updatedUser);
    localStorage.setItem('vera_user', JSON.stringify(updatedUser));
  };

  const deleteAddress = (id: string) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.savedAddresses.filter(a => a.id !== id);
    const updatedUser = { ...currentUser, savedAddresses: updatedAddresses };
    setCurrentUser(updatedUser);
    localStorage.setItem('vera_user', JSON.stringify(updatedUser));
  };

  const setDefaultAddress = (id: string) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.savedAddresses.map(a => ({
      ...a,
      isDefault: a.id === id,
    }));
    const updatedUser = { ...currentUser, savedAddresses: updatedAddresses };
    setCurrentUser(updatedUser);
    localStorage.setItem('vera_user', JSON.stringify(updatedUser));
  };

  // Orders State (Seeded with beautiful historic logs)
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vera_orders');
    if (saved) return JSON.parse(saved);
    
    // Seed with 2 mock historical orders for gorgeous visual rendering in Profile and Admin Panel
    return [
      {
        id: 'VR-2026-9041',
        customerName: 'Adelia Puspita',
        email: 'adelia.puspita@luxury.id',
        phone: '081234567890',
        address: 'Jl. Senopati No. 42, Kebayoran Baru',
        province: 'DKI Jakarta',
        city: 'Jakarta Selatan',
        district: 'Kebayoran Baru',
        postalCode: '12110',
        shippingMethod: 'Express Courier (Sameday)',
        shippingCost: 45000,
        items: [
          {
            productId: 'p1',
            name: 'Nuit Sombre Eau de Parfum',
            price: 1935000, // 10% discount included from 2150000
            quantity: 1,
            selectedVariants: { 'Concentration': 'Extrait 100ml' },
            image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
          },
          {
            productId: 'p2',
            name: 'Santal Nobile Room Spray',
            price: 950000,
            quantity: 1,
            selectedVariants: { 'Bottle Size': 'Standard 250ml' },
            image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80',
          }
        ],
        subtotal: 2885000,
        discount: 288500, // applied VERA10 (10% off)
        voucherCode: 'VERA10',
        tax: 285615, // 11% PPN on discounted total
        grandTotal: 2927115,
        status: 'Completed',
        paymentMethod: 'GoPay',
        paymentStatus: 'Paid',
        trackingNumber: 'IDX-990421-JKT',
        createdAt: '2026-06-25T14:32:00.000Z',
      },
      {
        id: 'VR-2026-8790',
        customerName: 'Rayhan Sasmita',
        email: 'rayhan.s@gmail.com',
        phone: '08119876543',
        address: 'Jl. Dago Asri III No. 8',
        province: 'Jawa Barat',
        city: 'Bandung',
        district: 'Dago',
        postalCode: '40135',
        shippingMethod: 'Regular Cargo',
        shippingCost: 15000,
        items: [
          {
            productId: 'p5',
            name: 'The No. 4 Brass Hourglass',
            price: 1800000,
            quantity: 1,
            selectedVariants: { 'Finish': 'Raw Brass (Patina-ready)' },
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          }
        ],
        subtotal: 1800000,
        discount: 0,
        tax: 198000,
        grandTotal: 2013000,
        status: 'Shipped',
        paymentMethod: 'Bank Transfer (BCA)',
        paymentStatus: 'Paid',
        trackingNumber: 'REG-552011-BNDG',
        createdAt: '2026-07-04T09:15:00.000Z',
      }
    ];
  });

  const createOrder = (orderData: Omit<Order, 'id' | 'status' | 'paymentStatus' | 'createdAt'>) => {
    const trackingNum = `TRK-${Math.floor(100000 + Math.random() * 900000)}`;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      ...orderData,
      id: `VR-2026-${randomSuffix}`,
      status: 'Waiting Payment',
      paymentStatus: 'Unpaid',
      trackingNumber: trackingNum,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem('vera_orders', JSON.stringify(updated));
      return updated;
    });

    // Reduce stock counts for products
    setProducts((prev) => {
      const updatedProds = prev.map((p) => {
        const orderItem = orderData.items.find((item) => item.productId === p.id);
        if (orderItem) {
          return { ...p, stock: Math.max(0, p.stock - orderItem.quantity) };
        }
        return p;
      });
      localStorage.setItem('vera_products', JSON.stringify(updatedProds));
      return updatedProds;
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => {
      const updated = prev.map((o) => (o.id === orderId ? { ...o, status } : o));
      localStorage.setItem('vera_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const updateOrderPayment = (orderId: string, paymentStatus: PaymentStatus) => {
    setOrders((prev) => {
      const updated = prev.map((o) => {
        if (o.id === orderId) {
          const status: OrderStatus = paymentStatus === 'Paid' ? 'Paid' : o.status;
          return { ...o, paymentStatus, status };
        }
        return o;
      });
      localStorage.setItem('vera_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const updateOrderTracking = (orderId: string, trackingNum: string) => {
    setOrders((prev) => {
      const updated = prev.map((o) => (o.id === orderId ? { ...o, trackingNumber: trackingNum } : o));
      localStorage.setItem('vera_orders', JSON.stringify(updated));
      return updated;
    });
  };

  // Sync state helpers on localstorage update
  useEffect(() => {
    localStorage.setItem('vera_products', JSON.stringify(products));
  }, [products]);

  return (
    <StoreContext.Provider
      value={{
        currentView,
        viewParams,
        navigateTo,
        products,
        setProducts,
        reviews,
        addReview,
        recentlyViewed,
        addToRecentlyViewed,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        wishlist,
        toggleWishlist,
        currentUser,
        setCurrentUser,
        loginUser,
        registerUser,
        logoutUser,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        createOrder,
        updateOrderStatus,
        updateOrderPayment,
        updateOrderTracking,
        coupons,
        addCoupon,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
