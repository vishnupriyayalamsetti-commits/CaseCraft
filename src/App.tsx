/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Brand, 
  PhoneModel, 
  CaseDesign, 
  CaseColor, 
  CartItem, 
  WishlistItem, 
  Order, 
  OrderStatus 
} from './types';
import { BRANDS, MODELS, CASE_DESIGNS, COLLECTIONS } from './data';
import VirtualCasePreview from './components/VirtualCasePreview';
import ProductCard from './components/ProductCard';
import BrandShowcase from './components/BrandShowcase';
import ModelFinder from './components/ModelFinder';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AccountCenter from './components/AccountCenter';
import WhyChooseUs from './components/WhyChooseUs';
import AboutContact from './components/AboutContact';
import { 
  ShoppingBag, 
  Heart, 
  User, 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  Smartphone, 
  Star, 
  Grid, 
  Info,
  Clock,
  Compass,
  CheckCircle,
  HelpCircle,
  PackageCheck,
  X
} from 'lucide-react';

export default function App() {
  // --- STATE PERSISTENCE CLIENT-SIDE ---
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('casecraft_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('casecraft_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('casecraft_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync state modifications to browser memory
  useEffect(() => {
    localStorage.setItem('casecraft_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('casecraft_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  useEffect(() => {
    localStorage.setItem('casecraft_orders', JSON.stringify(orders));
  }, [orders]);

  // --- TRANSITORY NAV & DISPLAY CONTROLS ---
  const [selectedBrandId, setSelectedBrandId] = useState<string>('apple');
  const [activeModelId, setActiveModelId] = useState<string>('iphone-16-pro');
  const [activeDetailCase, setActiveDetailCase] = useState<{
    design: CaseDesign;
    color: CaseColor;
    brand: Brand;
    model: PhoneModel;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'showroom' | 'profile'>('home');

  // --- POPULAR FEATURED DESIGNS FEED HERO GALLERY ---
  const featuredCaseOne = CASE_DESIGNS.find(c => c.id === 'monarch-leather') || CASE_DESIGNS[0];
  const featuredCaseOneColor = featuredCaseOne.colors[0]; // Cognac
  const featuredCaseTwo = CASE_DESIGNS.find(c => c.id === 'stealth-aramid') || CASE_DESIGNS[5];
  const featuredCaseTwoColor = featuredCaseTwo.colors[0]; // Black Carbon

  // --- INTELLIGENT AI ADVISOR RECOMMENDATION QUIZ STATE ---
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [quizBrand, setQuizBrand] = useState('apple');
  const [quizRoutine, setQuizRoutine] = useState('executive'); // executive, outdoor, minimal, artistic
  const [quizMaterial, setQuizMaterial] = useState('leather'); // leather, carbon, transparent, armored
  const [recommendedDesign, setRecommendedDesign] = useState<CaseDesign | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Smooth element locator scroll helper
  const scrollToFinder = (brandId?: string) => {
    if (brandId) {
      setSelectedBrandId(brandId);
    }
    setActiveTab('showroom');
    setTimeout(() => {
      const finderEl = document.getElementById('phone-model-finder');
      if (finderEl) {
        finderEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  // --- CORE CART ENGINE ACTIONS ---
  const handleAddToCart = (
    design: CaseDesign,
    color: CaseColor,
    brand: Brand,
    model: PhoneModel,
    qty = 1
  ) => {
    const compositeId = `${design.id}-${brand.id}-${model.id}-${color.id}`;
    
    setCartItems(prev => {
      const exists = prev.find(item => item.id === compositeId);
      if (exists) {
        return prev.map(item => 
          item.id === compositeId 
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      const newItem: CartItem = {
        id: compositeId,
        design,
        brand,
        model,
        color,
        quantity: qty,
        priceAtPurchase: design.price,
      };
      return [...prev, newItem];
    });

    // Close the detail overlay on direct success
    setActiveDetailCase(null);
    setIsCartOpen(true);
  };

  const handleInstantAdd = (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => {
    handleAddToCart(design, color, brand, model, 1);
  };

  const handleUpdateCartQty = (itemId: string, quantity: number) => {
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  // --- WISHLIST ENGINE ACTIONS ---
  const handleToggleWishlist = (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => {
    const compositeId = `${design.id}-${brand.id}-${model.id}-${color.id}`;
    const exists = wishlistItems.find(item => item.id === compositeId);

    if (exists) {
      setWishlistItems(prev => prev.filter(item => item.id !== compositeId));
    } else {
      const newItem: WishlistItem = {
        id: compositeId,
        design,
        brand,
        model,
        color,
      };
      setWishlistItems(prev => [...prev, newItem]);
    }
  };

  const isItemWishlisted = (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => {
    const compositeId = `${design.id}-${brand.id}-${model.id}-${color.id}`;
    return wishlistItems.some(item => item.id === compositeId);
  };

  const handleMoveWishlistToCart = (wItem: WishlistItem) => {
    handleAddToCart(wItem.design, wItem.color, wItem.brand, wItem.model, 1);
    setWishlistItems(prev => prev.filter(item => item.id !== wItem.id));
  };

  // --- ACCOUNT ORDERS PROGRESS ENGINE ACTIONS ---
  const handlePlaceOrder = (completedOrder: Order) => {
    setOrders(prev => [completedOrder, ...prev]);
    setActiveTab('profile');
    // Scroll automatically down to profile order history tracking panel
    setTimeout(() => {
      const orderEl = document.getElementById('account-center-panel');
      if (orderEl) {
        orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 200);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => 
      prev.map(ord => 
        ord.id === orderId 
          ? { ...ord, status }
          : ord
      )
    );
  };

  const handleClearOrderHistory = () => {
    setOrders([]);
  };

  // --- AI RECOMMENDATION ADVISOR LOGIC ---
  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Choose the best matching CaseCraft design based on criteria
    let matchedDesign: CaseDesign;
    if (quizRoutine === 'executive' || quizMaterial === 'leather') {
      matchedDesign = CASE_DESIGNS.find(c => c.id === 'monarch-leather') || CASE_DESIGNS[0];
    } else if (quizRoutine === 'outdoor' || quizMaterial === 'armored') {
      matchedDesign = CASE_DESIGNS.find(c => c.id === 'vanguard-armored') || CASE_DESIGNS[3];
    } else if (quizMaterial === 'carbon') {
      matchedDesign = CASE_DESIGNS.find(c => c.id === 'stealth-aramid') || CASE_DESIGNS[5];
    } else if (quizRoutine === 'artistic') {
      matchedDesign = CASE_DESIGNS.find(c => c.id === 'cyberpunk-matrix') || CASE_DESIGNS[6];
    } else {
      matchedDesign = CASE_DESIGNS.find(c => c.id === 'crystal-glimmer') || CASE_DESIGNS[2];
    }

    setRecommendedDesign(matchedDesign);
    setQuizSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] selection:bg-indigo-600 selection:text-white flex flex-col font-sans">
      
      {/* 1. TOP STICKY PREMIUM INFORMATIONAL PROMOTION BAR */}
      <div className="w-full bg-gradient-to-r from-neutral-950 via-indigo-900/45 to-neutral-955 border-b border-white/10 px-4 py-2.5 text-center text-xs text-neutral-300 font-mono flex items-center justify-center gap-3">
        <Sparkles size={11} className="text-indigo-400 animate-pulse shrink-0" />
        <span>LIMITED RELEASE: Get 15% off all structural cases with coupon <span className="text-indigo-400 font-bold underline">CRAFT15</span></span>
        <span className="hidden md:inline text-neutral-550">|</span>
        <span className="hidden md:inline flex items-center gap-1"><Clock size={11} className="text-emerald-500" /> Dispatching Worldwide within 24h</span>
      </div>

      {/* 2. CORPORATE HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-white/10 w-full px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          
          {/* Brand Identity / logo */}
          <button 
            id="nav-logo"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 group cursor-pointer text-start"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
              <div className="w-4 h-5 border-2 border-white rounded-sm"></div>
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-tighter block text-white leading-none">CaseCraft</span>
              <span className="text-[9px] font-mono tracking-widest text-[#F5F5F5]/40 uppercase mt-1 block">Showroom</span>
            </div>
          </button>

          {/* Navigation Links centered */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-neutral-400">
            <button
              id="nav-home-btn"
              onClick={() => setActiveTab('home')}
              className={`hover:text-white transition-colors py-1 ${activeTab === 'home' ? 'text-white border-b-2 border-violet-500' : ''}`}
            >
              Showroom Page
            </button>
            <button
              id="nav-showroom-btn"
              onClick={() => {
                setActiveTab('showroom');
                scrollToFinder();
              }}
              className={`hover:text-white transition-colors py-1 ${activeTab === 'showroom' ? 'text-white border-b-2 border-violet-500' : ''}`}
            >
              Model Finder
            </button>
            <a href="#why-choose-us-section" className="hover:text-white transition-colors">Our Standard</a>
            <a href="#about-contact-section" className="hover:text-white transition-colors">Boutique Story</a>
            <button
              id="nav-tracking-center-btn"
              onClick={() => setActiveTab('profile')}
              className={`hover:text-white transition-colors py-1 flex items-center gap-1.5 ${
                activeTab === 'profile' ? 'text-white border-b-2 border-violet-500' : ''
              }`}
            >
              {orders.length > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              )}
              <span>Orders & Stats</span>
            </button>
          </nav>

          {/* Right Action Widgets: Wishlist & Shopping Bag icon */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Recommendation Generator Trigger */}
            <button
              id="header-quiz-trigger"
              onClick={() => {
                setIsQuizModalOpen(true);
                setQuizSubmitted(false);
              }}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-650 hover:bg-violet-600 text-white font-mono text-[10px] transition"
              title="Interactive Case matching quiz"
            >
              <Sparkles size={11} className="animate-spin-slow text-yellow-300" />
              <span>AI Case Advisor</span>
            </button>

            {/* Profile trigger */}
            <button
              id="header-profile-btn"
              onClick={() => setActiveTab('profile')}
              className={`p-2 rounded-xl border transition-all ${
                activeTab === 'profile'
                  ? 'bg-neutral-900 border-violet-550 text-white'
                  : 'bg-neutral-950 border-neutral-850 hover:border-neutral-750 text-neutral-400'
              }`}
              title="Account Dashboard"
            >
              <User size={16} />
            </button>

            {/* Wishlist indicator badge */}
            <button
              id="header-wishlist-btn"
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 rounded-xl bg-neutral-950 border border-neutral-850 hover:border-neutral-750 text-neutral-400 hover:text-white transition relative"
              title="Saved items"
            >
              <Heart size={16} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[9px] font-mono rounded-full flex items-center justify-center font-bold">
                  {wishlistItems.length}
                </span>
              )}
            </button>

            {/* Shopping cart indicator badge */}
            <button
              id="header-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-sans text-xs flex items-center gap-2 shadow-lg transition active:scale-95"
            >
              <ShoppingBag size={14} />
              <span className="font-mono font-medium">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </button>

          </div>

        </div>
      </header>

      {/* 3. CORE SUB-VIEW TRANSITIONS */}
      <main className="flex-1">
        
        {activeTab === 'home' && (
          <div id="showroom-portal-view" className="animate-fade-in space-y-20 pb-20">
            
            {/* HERO MARKETING SECTION WITH FLUID METRIC ACCENTS */}
            <section id="homepage-hero" className="relative overflow-hidden w-full px-6 sm:px-10 lg:px-16 py-16 sm:py-24 max-w-7xl mx-auto">
              
              <div className="absolute top-1/4 left-1/4 h-80 w-80 bg-violet-500/10 rounded-full blur-3xl -z-10" />
              <div className="absolute bottom-1/4 right-1/4 h-80 w-80 bg-indigo-500/5 rounded-full blur-3xl -z-10" />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                
                {/* Hero Left Column Text */}
                <div className="md:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 py-1 px-3 border border-white/20 rounded-full text-[10px] uppercase tracking-widest text-indigo-400 font-bold font-mono">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                    2024 Collection Live
                  </div>

                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-light text-white tracking-tight leading-[0.95] mb-6">
                    Engineered for <br className="hidden lg:block" />
                    <span className="text-indigo-400 italic font-serif font-light">Precision</span>,<br />
                    Built for Life.
                  </h1>

                  <p className="text-white/60 text-base max-w-md mb-8 leading-relaxed font-light">
                    Premium materials meet laboratory-grade protection. Minimalist designs for every smartphone model, from Apple to Nothing.
                  </p>

                  <div className="text-xs text-indigo-400 font-mono italic p-2.5 border-l-2 border-indigo-600/60 bg-indigo-950/10 rounded-r-lg max-w-md">
                    "No matter what phone you own, CaseCraft has the perfect case for it."
                  </div>

                  {/* Buttons and call-to-action */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button
                      id="hero-shop-now-btn"
                      onClick={() => scrollToFinder()}
                      className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm tracking-widest uppercase text-xs transition-all flex items-center gap-2 cursor-pointer shadow-xl"
                    >
                      <span>Shop the Collection</span>
                      <ArrowRight size={13} />
                    </button>

                    <button
                      id="hero-quiz-trigger-btn"
                      onClick={() => {
                        setIsQuizModalOpen(true);
                        setQuizSubmitted(false);
                      }}
                      className="px-8 py-4 border border-white/20 hover:bg-white/5 text-white font-bold rounded-sm tracking-widest uppercase text-xs transition-all"
                    >
                      Interactive Advisor
                    </button>
                  </div>

                  {/* Trust factors quick line */}
                  <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 text-center text-[10px] font-mono text-neutral-400">
                    <div>
                      <span className="block text-white font-bold uppercase tracking-wider text-[11px] mb-1">10+ Brands</span>
                      <span className="opacity-75">Universal alignment</span>
                    </div>
                    <div>
                      <span className="block text-white font-bold uppercase tracking-wider text-[11px] mb-1">Mil-Spec</span>
                      <span className="opacity-75">Verified Drop defense</span>
                    </div>
                    <div>
                      <span className="block text-white font-bold uppercase tracking-wider text-[11px] mb-1">Patina Aging</span>
                      <span className="opacity-75">High-grade textures</span>
                    </div>
                  </div>
                </div>

                {/* Hero Right Column Visual COLLAGE Mockups */}
                <div className="md:col-span-5 relative flex justify-center items-center py-6">
                  
                  {/* Neon Ambient Background Frame */}
                  <div className="absolute inset-0 bg-radial-gradient from-indigo-500/15 via-transparent to-transparent opacity-80" />

                  {/* Floating Case 1 - Leather Monarch */}
                  <div className="relative z-10 -rotate-6 hover:rotate-0 transition-transform duration-500 hover:scale-105">
                    <VirtualCasePreview 
                      brand={BRANDS.find(b => b.id === 'apple') || BRANDS[0]} 
                      design={featuredCaseOne} 
                      selectedColor={featuredCaseOneColor} 
                    />
                    <div className="absolute -bottom-4 right-2 bg-[#0E0E10] border border-white/10 px-3 py-1.5 rounded-lg block shadow-lg text-[9px] font-mono whitespace-nowrap">
                      👑 <span className="text-white font-medium">Monarch Leather</span> - $59.99
                    </div>
                  </div>

                  {/* Floating Case 2 - Carbon Fiber */}
                  <div className="absolute left-[54%] top-6 rotate-12 hover:rotate-3 transition-transform duration-500 hover:scale-105 z-20">
                    <VirtualCasePreview 
                      brand={BRANDS.find(b => b.id === 'samsung') || BRANDS[1]} 
                      design={featuredCaseTwo} 
                      selectedColor={featuredCaseTwoColor} 
                    />
                    <div className="absolute -bottom-4 left-2 bg-[#0E0E10] border border-white/10 px-3 py-1.5 rounded-lg block shadow-lg text-[9px] font-mono whitespace-nowrap">
                      🚀 <span className="text-white font-medium">Stealth-600D Carbon</span> - $69.99
                    </div>
                  </div>

                </div>

              </div>

            </section>

            {/* PRODUCT COLLECTIONS ORGANISED SECTION */}
            <section id="featured-collections" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold">BREADTH OF PROTECTION</span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight mt-1">
                    Explore Signature Collections
                  </h2>
                </div>
                <span className="text-white/40 text-xs font-mono">Custom resins & aerospace-grade plates</span>
              </div>

              {/* Collections Cards Deck */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {COLLECTIONS.map((col) => (
                  <div
                    id={`collection-card-${col.id}`}
                    key={col.id}
                    className="group bg-[#0E0E10] border border-white/10 rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/50 cursor-pointer overflow-hidden relative min-h-[220px]"
                    onClick={() => {
                      scrollToFinder(); // anchor user straight there
                    }}
                  >
                    {/* Tiny visual dynamic backplane inside cards */}
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-indigo-500/5 group-hover:bg-indigo-500/15 blur-xl transition-all" />
                    
                    <div>
                      <span className="px-2 py-0.5 text-[8px] font-mono font-medium text-zinc-300 bg-black/60 border border-white/10 rounded">
                        {col.badge}
                      </span>
                      <h3 className="text-sm font-sans font-medium text-white mt-4 group-hover:text-indigo-400 transition-colors">
                        {col.name}
                      </h3>
                      <p className="text-[11px] text-white/50 leading-relaxed mt-2 line-clamp-3 font-light">
                        {col.description}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono text-zinc-400 group-hover:text-white flex items-center gap-1 mt-6">
                      Browse cases
                      <ChevronRight size={12} className="group-hover:translate-x-1 duration-200" />
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* BRAND SHORT-CUTS SHOWCASE BAR */}
            <section className="w-full py-6">
              <BrandShowcase 
                onSelectBrand={(brand) => scrollToFinder(brand.id)} 
                selectedBrandId={selectedBrandId}
              />
            </section>

            {/* CORE SELECTOR PHONE MODEL FINDER WORKFLOW */}
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ModelFinder 
                initialBrandId={selectedBrandId}
                onViewDetails={(des, col, br, md) => {
                  setActiveDetailCase({ design: des, color: col, brand: br, model: md });
                }}
                onInstantAdd={(des, col, br, md) => {
                  handleInstantAdd(des, col, br, md);
                }}
              />
            </section>

            {/* ACCREDITED ADVANTAGES BENEFITS GRIDS */}
            <section className="w-full">
              <WhyChooseUs />
            </section>

            {/* INTERACTIVE CUSTOMER FEATURE REVIEWS BOARD */}
            <section id="homepage-testimonials" className="max-w-7xl mx-auto w-full px-4 sm:px-6">
              <div className="bg-[#0E0E10] border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-semibold">SOCIAL FEEDBACK</span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight mt-1">
                    What Our Customers Say
                  </h2>
                  <p className="text-white/55 text-sm mt-3 font-light">
                    Satisfied device owners worldwide shield their primary flagship hardware with our exact fits.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      author: 'Elena R.',
                      rating: 5,
                      verified: true,
                      comment: 'The Monarch leather smells and feels so rich. Standard cases look cheap compared to this. Fits my iPhone 16 Pro absolutely perfectly.',
                      tag: 'iPhone 16 Pro owner'
                    },
                    {
                      author: 'Marcus Vance',
                      rating: 5,
                      verified: true,
                      comment: 'Stealth carbon fiber case is mind-blowingly thin. It literally adds no bulk to my Galaxy S24 Ultra but keeps it secure.',
                      tag: 'Galaxy S24 Ultra owner'
                    },
                    {
                      author: 'Sophia Chen',
                      rating: 5,
                      verified: true,
                      comment: 'Bought the Terrazzo Blush gold-embedded case for my Pixel 9. It is incredibly charming. The golden sprinkles glint beautifully!',
                      tag: 'Pixel 9 Pro owner'
                    }
                  ].map((elem, idx) => (
                    <div id={`static-testimonial-${idx}`} key={idx} className="bg-black/40 border border-white/5 p-6 rounded-xl flex flex-col justify-between">
                      <div>
                        {/* Rating stars */}
                        <div className="flex text-amber-500 mb-4">
                          {Array.from({ length: elem.rating }).map((_, st) => (
                            <Star key={st} size={12} className="fill-current" />
                          ))}
                        </div>
                        <p className="text-white/80 text-xs leading-relaxed italic font-light">
                          "{elem.comment}"
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-950/40 text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-900/30">
                          {elem.author.charAt(0)}
                        </div>
                        <div>
                          <span className="block text-xs font-semibold text-white leading-none">{elem.author}</span>
                          <span className="text-[10px] text-zinc-550 font-mono mt-1 block">{elem.tag}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* 4. BRAND FINDER/CATALOG VIEW TAB */}
        {activeTab === 'showroom' && (
          <div id="showroom-direct-view" className="py-12 space-y-12 animate-fade-in">
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ModelFinder 
                initialBrandId={selectedBrandId}
                onViewDetails={(des, col, br, md) => {
                  setActiveDetailCase({ design: des, color: col, brand: br, model: md });
                }}
                onInstantAdd={(des, col, br, md) => {
                  handleInstantAdd(des, col, br, md);
                }}
              />
            </section>
          </div>
        )}

        {/* 5. USER DIAGNOSTIC PROFILE VIEW TAB */}
        {activeTab === 'profile' && (
          <div id="user-profile-direct-view" className="py-12 animate-fade-in select-none">
            <AccountCenter 
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
              onClearHistory={handleClearOrderHistory}
            />
          </div>
        )}

        {/* STORY ABOUT THE CRAFT & MESSAGE SENDER COMPONENT */}
        <AboutContact />

      </main>

      {/* 6. CORPORATE INFORMATIVE STATIC FOOTER */}
      <footer className="w-full py-12 bg-neutral-950 border-t border-neutral-900 px-4 sm:px-6 lg:px-8 text-xs text-neutral-500 font-mono select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-605 flex items-center justify-center">
                <span className="font-bold text-white text-xs">C</span>
              </div>
              <span className="font-sans font-semibold text-sm tracking-tight text-white">CaseCraft Co.</span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-550">
              Hand-sculpted layouts, aerospace weaves, and non-yellowing transparent polymer materials. Fits iPhone, Galaxy, Pixel, Nothing, and other flagship architectures.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Signature Shells</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => scrollToFinder()} className="hover:text-white transition">Monarch Premium Leather</button></li>
              <li><button onClick={() => scrollToFinder()} className="hover:text-white transition">Stealth-600D Carbon fiber</button></li>
              <li><button onClick={() => scrollToFinder()} className="hover:text-white transition">Crystal Glimmer Transparent</button></li>
              <li><button onClick={() => scrollToFinder()} className="hover:text-white transition">Vanguard Exo-Armor Kickstand</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Brand Safeguards</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#why-choose-us-section" className="hover:text-white transition">Precision CNC Tolerances</a></li>
              <li><a href="#why-choose-us-section" className="hover:text-white transition">Heat Dissipation Matrices</a></li>
              <li><a href="#why-choose-us-section" className="hover:text-white transition">1-Year Polymer Defect Warranty</a></li>
              <li><a href="#why-choose-us-section" className="hover:text-white transition">Encrypted Payment Sockets</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-semibold mb-1">Join the Craft Club</h4>
            <p className="text-[10px] text-neutral-550">Enter your email address to save on future limited structural releases.</p>
            <div className="flex gap-2">
              <input
                id="footer-email-field"
                type="text"
                placeholder="cooper.jane@gmail.com"
                className="bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 focus:outline-none focus:border-violet-600 text-xs grow text-white"
              />
              <button
                id="footer-join-btn"
                onClick={() => alert('Thanks for Joining!')}
                className="bg-violet-600 text-white rounded px-3 py-1.5 hover:bg-violet-500 font-sans font-medium text-xs whitespace-nowrap"
              >
                Sign Up
              </button>
            </div>
            <span className="block text-[9px] text-neutral-600 leading-tight">By signing up you agree to custom material announcements.</span>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-neutral-900 flex flex-wrap justify-between items-center gap-4 text-[10px] text-neutral-600">
          <span>© 2026 CaseCraft Corporate Ltd. All rights reserved. Precision-fit phone defense.</span>
          <div className="flex gap-4">
            <span className="hover:text-neutral-400 cursor-pointer">Security Cert</span>
            <span className="hover:text-neutral-400 cursor-pointer">Fit Regulations</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* --- FLOATING DRAWERS AND SCREEN MODALS --- */}

      {/* I. Product Configuration Cockpit Modal */}
      {activeDetailCase && (
        <ProductDetailModal
          design={activeDetailCase.design}
          initialColor={activeDetailCase.color}
          initialBrand={activeDetailCase.brand}
          initialModel={activeDetailCase.model}
          onClose={() => setActiveDetailCase(null)}
          onAddToCart={(design, color, brand, model, qty) => {
            handleAddToCart(design, color, brand, model, qty);
          }}
          onAddToWishlist={(design, color, brand, model) => {
            handleToggleWishlist(design, color, brand, model);
          }}
          isWishlisted={isItemWishlisted(
            activeDetailCase.design,
            activeDetailCase.color,
            activeDetailCase.brand,
            activeDetailCase.model
          )}
        />
      )}

      {/* II. Shopping Cart Slide Out drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onClearCart={() => setCartItems([])}
      />

      {/* III. Saved Favorites Wishlist slider drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveItem={(itemId) => {
          setWishlistItems(prev => prev.filter(item => item.id !== itemId));
        }}
        onMoveToCart={handleMoveWishlistToCart}
      />

      {/* IV. AI CASE INTUITIVE RECOMMENDATION ADVISOR MODAL */}
      {isQuizModalOpen && (
        <div id="quiz-backdrop" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setIsQuizModalOpen(false)}>
          <div 
            id="quiz-modal-box" 
            className="bg-neutral-900 border border-neutral-800 rounded-3xl w-full max-w-lg p-6 sm:p-8 relative shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-quiz-btn"
              onClick={() => setIsQuizModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-950 border border-neutral-850 text-neutral-400 hover:text-white transition"
            >
              <X size={15} />
            </button>

            <div className="text-center">
              <span className="text-[10px] uppercase tracking-widest text-violet-405 font-mono">INTELLIGENT ADVISOR</span>
              <h3 className="text-xl font-sans font-medium text-white tracking-tight mt-1">CaseCraft Smart Recommender</h3>
              <p className="text-neutral-405 text-xs mt-2 leading-relaxed">
                Answer three simple questions to matching the ultimate CaseCraft protection style specifically for your lifestyle context.
              </p>
            </div>

            {!quizSubmitted ? (
              <form onSubmit={handleQuizSubmit} className="space-y-4 text-xs font-mono">
                
                {/* Brand */}
                <div className="space-y-2">
                  <label className="text-[10px] text-neutral-500 block uppercase">1. What manufacturer do you own?</label>
                  <select
                    id="quiz-brand-select"
                    value={quizBrand}
                    onChange={(e) => setQuizBrand(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-neutral-200 focus:outline-none"
                  >
                    {BRANDS.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                {/* Routine */}
                <div className="space-y-2">
                  <label className="text-[10px] text-neutral-500 block uppercase">2. Describe your primary routine:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'executive', label: '📞 Business Metros' },
                      { id: 'outdoor', label: '⛰️ Hiking Outdoors' },
                      { id: 'minimal', label: '☕ Casual Slim fits' },
                      { id: 'artistic', label: '🎨 Creative Art HUD' },
                    ].map((opt) => (
                      <button
                        id={`quiz-routine-${opt.id}`}
                        key={opt.id}
                        type="button"
                        onClick={() => setQuizRoutine(opt.id)}
                        className={`p-2.5 rounded-lg border text-center transition-all ${
                          quizRoutine === opt.id
                            ? 'bg-violet-950/30 border-violet-500 text-white'
                            : 'bg-neutral-950 border-neutral-850 hover:border-neutral-750 text-neutral-450'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Materials */}
                <div className="space-y-2">
                  <label className="text-[10px] text-neutral-500 block uppercase">3. What raw physical texture fits you best?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'leather', label: 'Dressed Nappa Leather' },
                      { id: 'carbon', label: 'Carbon Twill weaves' },
                      { id: 'transparent', label: 'Glasslike Clear' },
                      { id: 'armored', label: 'Rough Dual armor' },
                    ].map((opt) => (
                      <button
                        id={`quiz-mat-${opt.id}`}
                        key={opt.id}
                        type="button"
                        onClick={() => setQuizMaterial(opt.id)}
                        className={`p-2.5 rounded-lg border text-center transition-all ${
                          quizMaterial === opt.id
                            ? 'bg-violet-950/30 border-violet-500 text-white'
                            : 'bg-neutral-950 border-neutral-850 hover:border-neutral-750 text-neutral-450'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  id="submit-quiz-btn"
                  type="submit"
                  className="w-full mt-2 bg-violet-605 hover:bg-violet-500 text-white font-sans font-semibold py-2.5 px-4 rounded-xl text-xs transition active:scale-97 cursor-pointer"
                >
                  Generate Ideal Shell Recommendation
                </button>

              </form>
            ) : (
              <div id="quiz-results" className="text-center py-4 space-y-4 animate-scale-up">
                <div className="p-3 bg-emerald-950/20 text-emerald-400 text-xs border border-emerald-900/40 rounded-lg font-mono">
                  ✓ Recommendation mapped successfully matching your criteria:
                </div>

                {recommendedDesign && (
                  <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-850 text-start flex gap-4 items-center">
                    
                    <div className="w-12 h-20 rounded-xl border border-neutral-800 flex items-center justify-center relative shrink-0" style={{ backgroundColor: recommendedDesign.colors[0].hex }}>
                      <div className="w-3 h-3 bg-neutral-900 rounded-full absolute top-4 shadow-inner" />
                      <span className="text-[5px] font-mono opacity-50 absolute bottom-1.5 font-bold">CRAFT</span>
                    </div>

                    <div className="flex-1">
                      <span className="text-[8px] font-mono text-violet-400 uppercase tracking-widest block">Your Match: {recommendedDesign.protectionLevel} PROTECTION</span>
                      <h4 className="text-sm font-semibold text-white leading-tight mt-1">{recommendedDesign.name}</h4>
                      <p className="text-[10px] text-neutral-450 mt-1.5 line-clamp-2 leading-relaxed">{recommendedDesign.description}</p>
                      
                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-neutral-900">
                        <span className="font-mono text-xs text-white font-bold">${recommendedDesign.price}</span>
                        
                        <button
                          id="view-quiz-recommendation-details"
                          onClick={() => {
                            const b = BRANDS.find(brand => brand.id === quizBrand) || BRANDS[0];
                            const m = MODELS.find(model => model.brandId === b.id) || MODELS[0];
                            setActiveDetailCase({
                              design: recommendedDesign,
                              color: recommendedDesign.colors[0],
                              brand: b,
                              model: m
                            });
                            setIsQuizModalOpen(false);
                          }}
                          className="px-3 py-1 bg-violet-600 hover:bg-violet-500 text-white rounded font-sans text-[10px] font-semibold transition"
                        >
                          Configure Match
                        </button>
                      </div>
                    </div>

                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    id="retake-quiz-btn"
                    onClick={() => setQuizSubmitted(false)}
                    className="flex-1 py-2 bg-neutral-950 hover:bg-neutral-905 text-neutral-300 font-mono text-xs rounded-xl border border-neutral-800 transition"
                  >
                    Retake Quiz
                  </button>
                  <button
                    id="finish-quiz-btn"
                    onClick={() => setIsQuizModalOpen(false)}
                    className="flex-1 py-2 bg-violet-600 hover:bg-violet-500 text-white font-sans font-semibold text-xs rounded-xl transition"
                  >
                    Got It!
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
