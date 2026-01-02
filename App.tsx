
import React, { useState, useEffect } from 'react';
import { MarketplaceState, Page, Product, Category } from './types';
import { INITIAL_STATE, CATEGORIES, MOCK_PRODUCTS } from './constants';
import { getAiSupportResponse } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<MarketplaceState>(INITIAL_STATE);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = (page: Page, productId: string | null = null) => {
    setState(prev => ({ ...prev, currentPage: page, selectedProductId: productId }));
    window.scrollTo(0, 0);
  };

  const addToCart = (product: Product) => {
    setState(prev => ({ ...prev, cart: [...prev.cart, product] }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('BROWSE');
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    
    try {
      const response = await getAiSupportResponse(userMsg);
      setChatMessages(prev => [...prev, { role: 'ai', text: response || "I'm sorry, I couldn't process that." }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: "Support is currently unavailable. Please try again later." }]);
    }
  };

  // Components for each page
  const Navbar = () => (
    <nav className="bg-[#1a1c22] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div 
              className="text-2xl font-black text-[#f59e0b] cursor-pointer flex items-center gap-2"
              onClick={() => navigate('HOME')}
            >
              <span className="bg-[#f59e0b] text-[#1a1c22] px-2 py-0.5 rounded italic">Z2U</span>
              <span className="hidden sm:inline">CLONE</span>
            </div>
            
            <form onSubmit={handleSearch} className="hidden md:flex relative w-96">
              <input 
                type="text" 
                placeholder="Search games, currency, accounts..."
                className="w-full bg-[#2a2d35] text-gray-200 border-none rounded-md px-4 py-2 pl-10 focus:ring-2 focus:ring-[#f59e0b]"
                value={state.searchQuery}
                onChange={e => setState(p => ({...p, searchQuery: e.target.value}))}
              />
              <span className="absolute left-3 top-2.5 text-gray-500">🔍</span>
            </form>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button className="text-gray-400 hover:text-white font-medium" onClick={() => navigate('BROWSE')}>Browse</button>
            <button className="text-gray-400 hover:text-white font-medium" onClick={() => navigate('DASHBOARD')}>Sell</button>
            <div className="flex items-center gap-4 border-l border-gray-700 pl-6">
              <div className="relative cursor-pointer" onClick={() => navigate('CHECKOUT')}>
                <span className="text-xl">🛒</span>
                {state.cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {state.cart.length}
                  </span>
                )}
              </div>
              <div 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={() => navigate('DASHBOARD')}
              >
                <img src={state.user?.avatar} alt="User" className="w-8 h-8 rounded-full border border-gray-700 group-hover:border-[#f59e0b]" />
                <div className="hidden lg:block text-left">
                  <p className="text-xs text-gray-400">Balance</p>
                  <p className="text-sm font-bold text-white">${state.user?.balance.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-400">
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1a1c22] border-t border-gray-800 p-4">
          <form onSubmit={handleSearch} className="mb-4 relative">
            <input 
              type="text" 
              placeholder="Search..."
              className="w-full bg-[#2a2d35] text-gray-200 border-none rounded-md px-4 py-2 pl-10"
              value={state.searchQuery}
              onChange={e => setState(p => ({...p, searchQuery: e.target.value}))}
            />
            <span className="absolute left-3 top-2.5 text-gray-500">🔍</span>
          </form>
          <div className="flex flex-col gap-4">
            <button className="text-left text-gray-400 hover:text-white" onClick={() => { navigate('HOME'); setIsMobileMenuOpen(false); }}>Home</button>
            <button className="text-left text-gray-400 hover:text-white" onClick={() => { navigate('BROWSE'); setIsMobileMenuOpen(false); }}>Browse</button>
            <button className="text-left text-gray-400 hover:text-white" onClick={() => { navigate('DASHBOARD'); setIsMobileMenuOpen(false); }}>My Dashboard</button>
          </div>
        </div>
      )}
    </nav>
  );

  const Hero = () => (
    <div className="bg-[#14151a] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 relative h-80 rounded-xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Promo"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center px-12">
              <span className="bg-[#f59e0b] text-[#1a1c22] w-fit px-3 py-1 rounded-full text-xs font-bold mb-4">WINTER SALE</span>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">UP TO 70% OFF<br/>GAME ACCOUNTS</h1>
              <p className="text-gray-300 mb-8 max-w-md">Secure your dream account today with full email access and Z2U protection guarantee.</p>
              <button 
                className="bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1c22] font-black py-3 px-8 rounded-lg transition-all w-fit"
                onClick={() => navigate('BROWSE')}
              >
                BROWSE NOW
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex-1 bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] rounded-xl p-6 flex flex-col justify-between shadow-lg">
              <div>
                <h3 className="text-xl font-black text-white">GAME CURRENCY</h3>
                <p className="text-blue-100 text-sm">Instant delivery, cheapest prices.</p>
              </div>
              <button onClick={() => navigate('BROWSE')} className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 rounded-lg transition-colors">SHOP GOLD</button>
            </div>
            <div className="flex-1 bg-gradient-to-br from-[#ef4444] to-[#b91c1c] rounded-xl p-6 flex flex-col justify-between shadow-lg">
              <div>
                <h3 className="text-xl font-black text-white">RELIABLE SELLERS</h3>
                <p className="text-red-100 text-sm">Hand-picked high quality verified vendors.</p>
              </div>
              <button onClick={() => navigate('DASHBOARD')} className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 rounded-lg transition-colors">START SELLING</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CategoryGrid = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map(cat => (
          <div 
            key={cat.id} 
            className="bg-[#1a1c22] hover:bg-[#252830] border border-gray-800 rounded-xl p-6 flex flex-col items-center gap-4 cursor-pointer transition-all hover:-translate-y-1 shadow-md hover:shadow-xl"
            onClick={() => { setState(p => ({...p, selectedCategory: cat.id})); navigate('BROWSE'); }}
          >
            <span className="text-4xl">{cat.icon}</span>
            <span className="text-sm font-bold text-gray-300">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // Fix: Explicitly type ProductCard to include React standard props like 'key'
  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="bg-[#1a1c22] border border-gray-800 rounded-xl overflow-hidden hover:border-[#f59e0b] transition-all group flex flex-col h-full">
      <div className="relative h-48 cursor-pointer" onClick={() => navigate('DETAIL', product.id)}>
        <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
        <div className="absolute top-3 left-3 bg-[#f59e0b] text-[#1a1c22] text-[10px] font-black px-2 py-0.5 rounded italic">
          {product.game}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 
          className="text-white font-bold text-sm mb-2 line-clamp-2 hover:text-[#f59e0b] cursor-pointer"
          onClick={() => navigate('DETAIL', product.id)}
        >
          {product.title}
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#f59e0b] text-xs font-bold">★ {product.sellerRating}</span>
          <span className="text-gray-500 text-xs">{product.sellerName}</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="text-lg font-black text-white">${product.price.toFixed(2)}</div>
          <button 
            onClick={() => addToCart(product)}
            className="bg-[#2a2d35] hover:bg-[#f59e0b] text-gray-300 hover:text-[#1a1c22] w-8 h-8 rounded-lg flex items-center justify-center transition-all"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );

  const FeaturedSection = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black text-white uppercase flex items-center gap-3">
          <span className="w-2 h-8 bg-[#f59e0b] rounded-full"></span>
          Trending Now
        </h2>
        <button className="text-[#f59e0b] text-sm font-bold hover:underline" onClick={() => navigate('BROWSE')}>View All Listings →</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_PRODUCTS.filter(p => p.isFeatured).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );

  const BrowsePage = () => {
    const filtered = MOCK_PRODUCTS.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || p.game.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchCat = state.selectedCategory ? p.categoryId === state.selectedCategory : true;
      return matchSearch && matchCat;
    });

    return (
      <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h3 className="text-white font-bold mb-4">Categories</h3>
              <div className="space-y-2">
                <div 
                  className={`cursor-pointer px-4 py-2 rounded-lg text-sm ${!state.selectedCategory ? 'bg-[#f59e0b] text-[#1a1c22]' : 'bg-[#2a2d35] text-gray-400'}`}
                  onClick={() => setState(p => ({...p, selectedCategory: null}))}
                >
                  All Items
                </div>
                {CATEGORIES.map(cat => (
                  <div 
                    key={cat.id}
                    className={`cursor-pointer px-4 py-2 rounded-lg text-sm transition-all ${state.selectedCategory === cat.id ? 'bg-[#f59e0b] text-[#1a1c22]' : 'bg-[#2a2d35] text-gray-400 hover:text-white'}`}
                    onClick={() => setState(p => ({...p, selectedCategory: cat.id}))}
                  >
                    {cat.name}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Price Range</h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Min" className="w-full bg-[#2a2d35] border-none rounded p-2 text-sm" />
                <input type="text" placeholder="Max" className="w-full bg-[#2a2d35] border-none rounded p-2 text-sm" />
              </div>
            </div>

            <div className="bg-[#1a1c22] p-4 rounded-xl border border-gray-800">
               <p className="text-xs text-gray-500 mb-2">Need a custom item?</p>
               <button className="text-[#f59e0b] text-xs font-bold" onClick={() => setIsChatOpen(true)}>Ask Support Assistant</button>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white">Results ({filtered.length})</h2>
              <select className="bg-[#1a1c22] text-gray-400 border border-gray-800 rounded-lg px-4 py-2 text-sm">
                <option>Sort by: Newest</option>
                <option>Sort by: Price (Low to High)</option>
                <option>Sort by: Price (High to Low)</option>
              </select>
            </div>
            
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="text-center py-20 bg-[#1a1c22] rounded-3xl border border-dashed border-gray-800">
                <span className="text-6xl block mb-4">🔦</span>
                <p className="text-gray-400">No matching products found. Try adjusting your filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  };

  const DetailPage = () => {
    const product = MOCK_PRODUCTS.find(p => p.id === state.selectedProductId);
    if (!product) return null;

    return (
      <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#1a1c22] rounded-2xl overflow-hidden border border-gray-800">
              <img src={product.image} alt={product.title} className="w-full aspect-video object-cover" />
            </div>
            
            <div className="space-y-6">
              <h1 className="text-3xl font-black text-white">{product.title}</h1>
              <div className="flex flex-wrap gap-4">
                <div className="bg-[#2a2d35] px-4 py-2 rounded-full text-xs text-gray-400 flex items-center gap-2">
                  <span className="text-[#f59e0b]">🎮</span> {product.game}
                </div>
                <div className="bg-[#2a2d35] px-4 py-2 rounded-full text-xs text-gray-400 flex items-center gap-2">
                  <span className="text-[#f59e0b]">⚡</span> {product.deliverySpeed} Delivery
                </div>
                <div className="bg-[#2a2d35] px-4 py-2 rounded-full text-xs text-gray-400 flex items-center gap-2">
                  <span className="text-[#f59e0b]">📦</span> {product.stock} in Stock
                </div>
              </div>
              
              <div className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-8">
                <h3 className="text-lg font-bold text-white mb-4">Product Description</h3>
                <p className="text-gray-400 leading-relaxed">{product.description}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-8 sticky top-24 shadow-2xl">
              <div className="text-4xl font-black text-white mb-6">${product.price.toFixed(2)}</div>
              
              <div className="space-y-4 mb-8">
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1c22] font-black py-4 rounded-xl transition-all shadow-lg active:scale-95"
                >
                  ADD TO CART
                </button>
                <button className="w-full border-2 border-[#f59e0b] text-[#f59e0b] font-black py-4 rounded-xl hover:bg-[#f59e0b]/10 transition-all">
                  BUY NOW
                </button>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${product.sellerName}`} className="w-10 h-10 rounded-lg bg-[#2a2d35]" alt="Seller" />
                  <div>
                    <p className="text-white font-bold">{product.sellerName}</p>
                    <p className="text-[#f59e0b] text-xs font-bold">★ {product.sellerRating} (2,400+ Sales)</p>
                  </div>
                </div>
                <button className="w-full bg-[#2a2d35] hover:bg-[#3a3d45] text-gray-300 font-bold py-2 rounded-lg text-sm">Contact Seller</button>
              </div>
            </div>

            <div className="bg-[#1a1c22]/50 border border-gray-800 rounded-2xl p-6">
              <h4 className="text-white font-bold text-sm mb-4">Why choose Z2U?</h4>
              <ul className="space-y-3">
                <li className="text-xs text-gray-500 flex items-center gap-2">✅ Buyer Protection System</li>
                <li className="text-xs text-gray-500 flex items-center gap-2">✅ 24/7 Support Assistant</li>
                <li className="text-xs text-gray-500 flex items-center gap-2">✅ Verified High-Quality Vendors</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DashboardPage = () => (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 space-y-4">
          <div className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-6 text-center">
            <img src={state.user?.avatar} className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-[#f59e0b]" alt="User" />
            <h3 className="text-white font-bold">{state.user?.username}</h3>
            <p className="text-xs text-gray-500 mb-4">{state.user?.email}</p>
            <div className="bg-[#2a2d35] rounded-lg p-3">
              <p className="text-xs text-gray-500">Available Balance</p>
              <p className="text-lg font-black text-[#f59e0b]">${state.user?.balance.toFixed(2)}</p>
            </div>
          </div>
          
          <nav className="space-y-1">
            {['My Orders', 'My Listings', 'Messaging', 'Settings', 'Withdraw Funds'].map((item, idx) => (
              <button 
                key={idx}
                className={`w-full text-left px-6 py-3 rounded-xl text-sm font-bold transition-all ${idx === 1 ? 'bg-[#f59e0b] text-[#1a1c22]' : 'text-gray-400 hover:bg-[#2a2d35] hover:text-white'}`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-white">MY LISTINGS</h2>
            <button className="bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1c22] px-6 py-2 rounded-xl font-bold">Create New Listing</button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {MOCK_PRODUCTS.slice(0, 2).map(product => (
              <div key={product.id} className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-4 flex items-center gap-6 group hover:border-gray-600 transition-all">
                <img src={product.image} className="w-20 h-20 rounded-lg object-cover" alt="Product" />
                <div className="flex-1">
                  <h4 className="text-white font-bold group-hover:text-[#f59e0b] cursor-pointer" onClick={() => navigate('DETAIL', product.id)}>{product.title}</h4>
                  <p className="text-xs text-gray-500">{product.game} • {product.stock} in stock</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-white">${product.price.toFixed(2)}</p>
                  <p className="text-[10px] text-green-500 font-bold">ACTIVE</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-[#2a2d35] rounded-lg text-xs hover:bg-gray-700">✏️</button>
                  <button className="p-2 bg-[#ef4444]/20 rounded-lg text-xs hover:bg-[#ef4444]/40 text-red-500">🗑️</button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1a1c22] p-6 rounded-2xl border border-gray-800">
               <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">Total Sales</h4>
               <p className="text-3xl font-black text-white">$1,420.00</p>
            </div>
            <div className="bg-[#1a1c22] p-6 rounded-2xl border border-gray-800">
               <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">Orders Pending</h4>
               <p className="text-3xl font-black text-[#f59e0b]">4</p>
            </div>
            <div className="bg-[#1a1c22] p-6 rounded-2xl border border-gray-800">
               <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">Rating Score</h4>
               <p className="text-3xl font-black text-green-500">4.9/5</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );

  const CheckoutPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-12 min-h-screen">
      <h2 className="text-3xl font-black text-white mb-8">SECURE CHECKOUT</h2>
      
      {state.cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            {state.cart.map((item, idx) => (
              <div key={idx} className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-4 flex gap-4">
                <img src={item.image} className="w-24 h-24 rounded-xl object-cover" alt="Item" />
                <div className="flex-1">
                  <h4 className="text-white font-bold">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.game}</p>
                  <p className="text-lg font-black text-[#f59e0b] mt-2">${item.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => setState(p => ({...p, cart: p.cart.filter((_, i) => i !== idx)}))}
                  className="text-gray-600 hover:text-red-500 font-bold self-start"
                >
                  REMOVE
                </button>
              </div>
            ))}
          </div>

          <div className="bg-[#1a1c22] border border-gray-800 rounded-2xl p-8 h-fit shadow-2xl">
            <h3 className="text-white font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Subtotal</span>
                <span>${state.cart.reduce((a, b) => a + b.price, 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Service Fee</span>
                <span>$2.50</span>
              </div>
              <div className="border-t border-gray-800 pt-4 flex justify-between text-xl font-black text-white">
                <span>Total</span>
                <span>${(state.cart.reduce((a, b) => a + b.price, 0) + 2.50).toFixed(2)}</span>
              </div>
            </div>
            
            <button className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1c22] font-black py-4 rounded-xl shadow-lg transition-all active:scale-95">
              PROCEED TO PAYMENT
            </button>
            <p className="text-[10px] text-gray-500 text-center mt-4">Protected by Z2U Secure Guarantee 🛡️</p>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-[#1a1c22] rounded-3xl">
          <span className="text-6xl block mb-6">🛒</span>
          <p className="text-gray-400 mb-8">Your shopping cart is empty.</p>
          <button 
            className="bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1c22] font-black px-12 py-3 rounded-xl shadow-lg"
            onClick={() => navigate('HOME')}
          >
            START SHOPPING
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[#14151a] min-h-screen text-gray-200 selection:bg-[#f59e0b] selection:text-[#1a1c22]">
      <Navbar />
      
      {state.currentPage === 'HOME' && (
        <>
          <Hero />
          <CategoryGrid />
          <FeaturedSection />
          <div className="bg-[#1a1c22] py-20">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <span className="text-4xl block mb-4">🛡️</span>
                <h4 className="text-white font-bold mb-2 uppercase">Safe & Secure</h4>
                <p className="text-gray-500 text-sm">Every transaction is protected by our robust escrow system.</p>
              </div>
              <div>
                <span className="text-4xl block mb-4">💬</span>
                <h4 className="text-white font-bold mb-2 uppercase">24/7 Support</h4>
                <p className="text-gray-500 text-sm">Our AI and human agents are ready to help you anytime.</p>
              </div>
              <div>
                <span className="text-4xl block mb-4">🌎</span>
                <h4 className="text-white font-bold mb-2 uppercase">Global Trading</h4>
                <p className="text-gray-500 text-sm">Join millions of gamers worldwide in the ultimate marketplace.</p>
              </div>
            </div>
          </div>
        </>
      )}

      {state.currentPage === 'BROWSE' && <BrowsePage />}
      {state.currentPage === 'DETAIL' && <DetailPage />}
      {state.currentPage === 'DASHBOARD' && <DashboardPage />}
      {state.currentPage === 'CHECKOUT' && <CheckoutPage />}

      <footer className="bg-[#1a1c22] border-t border-gray-800 py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="text-2xl font-black text-[#f59e0b] flex items-center gap-2 italic">Z2U CLONE</div>
            <p className="text-gray-500 text-sm leading-relaxed">The premier destination for gaming assets. Fast, secure, and reliable trading since 2025.</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Categories</h5>
            <ul className="space-y-3 text-sm text-gray-500 font-bold">
              {CATEGORIES.slice(0, 4).map(c => <li key={c.id} className="hover:text-[#f59e0b] cursor-pointer">{c.name}</li>)}
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h5>
            <ul className="space-y-3 text-sm text-gray-500 font-bold">
              <li className="hover:text-[#f59e0b] cursor-pointer">Help Center</li>
              <li className="hover:text-[#f59e0b] cursor-pointer">Terms of Service</li>
              <li className="hover:text-[#f59e0b] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#f59e0b] cursor-pointer">Contact Us</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Stay Connected</h5>
            <div className="flex gap-4">
              {['🐦', '📸', '📘', '📺'].map((icon, i) => (
                <div key={i} className="w-10 h-10 bg-[#2a2d35] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#f59e0b] transition-all">{icon}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* AI Chat Support */}
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen ? (
          <div className="bg-[#1a1c22] border border-gray-800 rounded-2xl w-80 sm:w-96 h-[500px] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="bg-[#f59e0b] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <div className="text-[#1a1c22]">
                  <p className="font-black text-sm">Support Assistant</p>
                  <p className="text-[10px] font-bold">Powered by Gemini AI</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-[#1a1c22] hover:opacity-70 font-black text-xl">✕</button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div className="bg-[#2a2d35] text-gray-200 p-3 rounded-2xl rounded-tl-none text-xs max-w-[85%]">
                Hello! I'm the Z2U Support Assistant. How can I help you today?
              </div>
              {chatMessages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`p-3 rounded-2xl text-xs max-w-[85%] ${msg.role === 'user' ? 'bg-[#f59e0b] text-[#1a1c22] ml-auto rounded-tr-none font-bold' : 'bg-[#2a2d35] text-gray-200 rounded-tl-none leading-relaxed'}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleChatSubmit} className="p-4 border-t border-gray-800 flex gap-2">
              <input 
                type="text" 
                placeholder="Type your question..."
                className="flex-1 bg-[#2a2d35] border-none rounded-lg px-4 py-2 text-xs focus:ring-1 focus:ring-[#f59e0b]"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button className="bg-[#f59e0b] text-[#1a1c22] font-black px-4 rounded-lg text-xs">Send</button>
            </form>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-[#f59e0b] text-[#1a1c22] p-4 rounded-full shadow-2xl hover:scale-110 transition-all group flex items-center gap-2"
          >
            <span className="text-2xl">💬</span>
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-black whitespace-nowrap">SUPPORT AI</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
