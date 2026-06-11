/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem, Order, OrderStatus } from '../types';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Tag, 
  Lock, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  CreditCard,
  Building,
  QrCode,
  DollarSign
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onPlaceOrder: (order: Order) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onClearCart,
}: CartDrawerProps) {
  // Coupon State
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Shipping details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  // UPI or Card input helper mocks
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [upiHandler, setUpiHandler] = useState('');

  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.priceAtPurchase * item.quantity), 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const shippingCost = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const grandTotal = subtotal - discountAmount + shippingCost;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    
    const formattedCode = promoCode.trim().toUpperCase();
    if (formattedCode === 'CRAFT15') {
      setDiscountPercent(15);
      setPromoSuccess('Promo CRAFT15 applied! Enjoy 15% off your entire order value.');
    } else if (formattedCode === 'WELCOME10') {
      setDiscountPercent(10);
      setPromoSuccess('Welcome coupon applied! Enjoy 10% off your purchase.');
    } else if (formattedCode === 'FREESHIP') {
      setPromoSuccess('Promo applied! (Simulated Free Shipping is active for orders over $50 anyway!)');
    } else {
      setPromoError('Invalid coupon. Try using WELCOME10 or CRAFT15.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Basic fields validation
    if (!fullName.trim() || !email.trim() || !addressLine.trim() || !city.trim() || !postalCode.trim()) {
      setValidationError('Please complete all physical shipping address fields.');
      return;
    }

    if (cartItems.length === 0) {
      setValidationError('Your shopping cart is currently empty.');
      return;
    }

    setSubmitting(true);

    // Simulate standard secure payment buffer
    setTimeout(() => {
      const orderId = `CC-${Math.floor(100000 + Math.random() * 900000)}`;
      const trackingNumber = `TRK${Math.floor(10000000 + Math.random() * 90000000)}US`;
      
      const completedOrder: Order = {
        id: orderId,
        date: new Date().toISOString().split('T')[0],
        items: [...cartItems],
        totalPrice: grandTotal,
        status: OrderStatus.Processing,
        trackingNumber: trackingNumber,
        shippingAddress: {
          fullName,
          email,
          addressLine,
          city,
          postalCode,
          country,
          paymentMethod: paymentMethod.toUpperCase(),
        }
      };

      onPlaceOrder(completedOrder);
      setSubmitting(false);
      onClearCart();
      
      // Reset form variables
      setFullName('');
      setEmail('');
      setAddressLine('');
      setCity('');
      setPostalCode('');
      setCardNumber('');
      setCardExpiry('');
      setUpiHandler('');
      setDiscountPercent(0);
      setPromoCode('');
      
      // Flash final success state and close
      alert(`🎉 ORDER PLACED SUCCESSFULLY!\n\nOrder ID: ${orderId}\nEstimated Delivery: 2-3 Business Days.\nTrack progress in your Account Center.`);
      onClose();
    }, 1500);
  };

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-xs flex justify-end" onClick={onClose}>
      <div 
        id="cart-drawer-container"
        className="w-full max-w-lg bg-neutral-900 border-l border-neutral-800 h-full flex flex-col justify-between shadow-2xl relative animate-slide-left overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* HEADER SECTION */}
        <div className="p-6 border-b border-neutral-805 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-violet-400" />
            <span className="font-sans font-medium text-lg text-white">Your Shopping Bag</span>
            <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-[10px] font-mono text-neutral-300">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
            </span>
          </div>

          <button
            id="close-cart-btn"
            onClick={onClose}
            className="p-1 px-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors text-xs font-mono"
          >
            Close Bag [X]
          </button>
        </div>

        {/* MAIN BODY: ITEMS & CHECKOUT FORM CONTAINER */}
        <div className="flex-1 p-6 space-y-8 max-h-[calc(100vh-180px)] overflow-y-auto">
          
          {/* List of Cart Items */}
          {cartItems.length === 0 ? (
            <div id="empty-cart-state" className="py-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-neutral-950 border border-neutral-850 flex items-center justify-center text-neutral-500 mb-4 shadow-inner">
                <ShoppingBag size={26} />
              </div>
              <h3 className="text-md font-sans text-neutral-300">Your bag is empty</h3>
              <p className="text-neutral-500 text-xs mt-2 max-w-xs leading-relaxed">
                Add protective shells of your customized brand and style options. We'll show the breakdown here.
              </p>
              <button
                id="cart-continue-shopping"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-750 hover:border-neutral-600 rounded-xl text-xs font-mono text-white transition-all active:scale-95"
              >
                Start Browsing
              </button>
            </div>
          ) : (
            <div id="cart-items-list" className="space-y-4">
              <h3 className="text-[10px] font-mono text-neutral-450 uppercase tracking-widest border-b border-neutral-850 pb-2">Selected Cases</h3>
              
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-neutral-950 border border-neutral-850 relative group">
                  
                  {/* Miniature Miniature Case preview color block */}
                  <div className="w-14 h-24 rounded-xl border border-neutral-800 flex flex-col items-center justify-center relative shadow-inner overflow-hidden shrink-0" style={{ backgroundColor: item.color.hex }}>
                    <span className="text-[5px] font-mono opacity-40 text-neutral-300 absolute top-2">{item.brand.name}</span>
                    <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border border-neutral-800 absolute top-6" />
                    <span className="text-[6px] font-mono tracking-widest text-neutral-100 font-bold absolute bottom-2">CRAFT</span>
                  </div>

                  {/* Descriptions block */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2">
                        <h4 className="text-xs font-semibold text-white leading-tight font-sans">
                          {item.design.name}
                        </h4>
                        <button
                          id={`remove-cart-item-${item.id}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="text-neutral-500 hover:text-red-400 p-1 rounded transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <p className="text-[10px] text-neutral-400 font-mono mt-1 select-none">
                        Comp: <span className="text-white font-sans">{item.model.name}</span>
                      </p>
                      <p className="text-[10px] text-neutral-400 font-mono select-none">
                        Finish: <span className="text-white font-sans">{item.color.name}</span>
                      </p>
                    </div>

                    {/* Quantity managers & pricing */}
                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg p-1">
                        <button
                          id={`qty-minus-item-${item.id}`}
                          onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                          className="w-5 h-5 rounded hover:bg-neutral-950 text-neutral-400 hover:text-white flex items-center justify-center text-xs"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono text-white px-1.5">{item.quantity}</span>
                        <button
                          id={`qty-plus-item-${item.id}`}
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="w-5 h-5 rounded hover:bg-neutral-950 text-neutral-400 hover:text-white flex items-center justify-center text-xs"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-white">
                        ${(item.priceAtPurchase * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* DYNAMIC FORM AND BILLING SECTION */}
          {cartItems.length > 0 && (
            <>
              {/* Promo code drawer */}
              <form onSubmit={handleApplyPromo} className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2">
                <label className="text-[10px] font-mono text-neutral-400 block uppercase">Promotional Coupon</label>
                
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter coupon (e.g. CRAFT15)"
                    className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-violet-605 uppercase"
                  />
                  <button
                    id="apply-promo-btn"
                    type="submit"
                    className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg text-xs font-mono border border-neutral-750 transition"
                  >
                    Apply
                  </button>
                </div>

                {promoError && <p className="text-[9px] text-red-400 font-mono">✗ {promoError}</p>}
                {promoSuccess && <p className="text-[9px] text-emerald-400 font-mono">✓ {promoSuccess}</p>}
                <div className="text-[8px] text-neutral-500 font-mono">
                  💡 Hint: Standard checkouts can trigger <span className="text-violet-400">WELCOME10</span> (10%) or <span className="text-violet-400">CRAFT15</span> (15%).
                </div>
              </form>

              {/* Secure Shipping Details Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="border-t border-neutral-830 pt-4 flex items-center justify-between select-none">
                  <h3 className="text-[10px] font-mono text-neutral-450 uppercase tracking-widest">Delivery Address</h3>
                  <span className="text-[9px] font-mono text-neutral-500 flex items-center gap-1">
                    <Lock size={10} className="text-emerald-500" /> SSL SECURED
                  </span>
                </div>

                {validationError && (
                  <p className="text-[10px] text-red-400 font-mono bg-red-950/20 p-2.5 border border-red-900/40 rounded-lg">✗ {validationError}</p>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-mono text-neutral-400 block mb-1">Full Name</label>
                    <input
                      id="shipping-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Cooper"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-neutral-400 block mb-1">Email address</label>
                    <input
                      id="shipping-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="cooper.jane@gmail.com"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-neutral-400 block mb-1">Street Address</label>
                    <input
                      id="shipping-address"
                      type="text"
                      required
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="451 Oak Avenue Suite B"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-mono text-neutral-400 block mb-1">City</label>
                      <input
                        id="shipping-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="San Francisco"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-neutral-400 block mb-1">ZIP / Postal Code</label>
                      <input
                        id="shipping-zip"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="94107"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                      />
                    </div>
                  </div>
                </div>

                {/* PAYMENT SELECTION MOCK */}
                <div className="space-y-3 pt-2">
                  <label className="text-[10px] font-mono text-neutral-450 block uppercase tracking-widest mb-1.5">Payment Method</label>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'card', label: 'Credit Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI Sync', icon: QrCode },
                      { id: 'netbank', label: 'Net Bank', icon: Building },
                      { id: 'cod', label: 'Cash on Del.', icon: DollarSign },
                    ].map((method) => {
                      const Icon = method.icon;
                      const active = paymentMethod === method.id;
                      return (
                        <button
                          id={`pay-method-${method.id}`}
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`flex flex-col items-center justify-center py-2.5 px-1.5 rounded-xl border text-center transition-all ${
                            active
                              ? 'bg-violet-950/25 border-violet-500 text-white'
                              : 'bg-neutral-950 border-neutral-850 hover:border-neutral-750 text-neutral-400'
                          }`}
                        >
                          <Icon size={14} className="mb-1" />
                          <span className="text-[9px] font-mono tracking-tighter leading-none">{method.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Render payment details on selection context */}
                  {paymentMethod === 'card' && (
                    <div className="bg-neutral-955 p-3 rounded-xl border border-neutral-850 space-y-2 animate-fade-in text-[11px]">
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          id="mock-card-num"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="Card: 4242 4242 4242"
                          className="col-span-2 bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                        />
                        <input
                          id="mock-card-expiry"
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-neutral-200 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="bg-neutral-955 p-3 rounded-xl border border-neutral-850 space-y-2 animate-fade-in text-[11px]">
                      <input
                        id="mock-upi-id"
                        type="text"
                        value={upiHandler}
                        onChange={(e) => setUpiHandler(e.target.value)}
                        placeholder="Enter Virtual ID: john@okupi"
                        className="w-full bg-neutral-900 border border-neutral-850 rounded px-2.5 py-1.5 text-xs text-neutral-200 focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <p className="text-[9px] font-mono text-violet-400 bg-neutral-950/40 p-2 border border-neutral-850 rounded">
                      🤝 Paid upon physical shipment arrival. No advance card validation needed.
                    </p>
                  )}
                </div>

                {/* Submit Checkout action button */}
                <button
                  id="place-order-submit-btn"
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-4 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg transition-all active:scale-97 text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Securing Transaction & Crafting Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Secure Checkout · ${grandTotal.toFixed(2)}</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

        </div>

        {/* FOOTER TOTAL STATS STICKY BANNER */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-neutral-950 border-t border-neutral-805 space-y-2.5 select-none text-xs font-mono">
            <div className="flex justify-between text-neutral-450">
              <span>Item value</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discountPercent > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount coupon ({discountPercent}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-450">
              <span className="flex items-center gap-1">Shipping <Truck size={12} /></span>
              <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-white text-base font-semibold font-sans border-t border-neutral-800 pt-2.5">
              <span>Total cost</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
