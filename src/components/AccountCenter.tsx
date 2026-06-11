/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Order, OrderStatus, UserAccount } from '../types';
import { 
  User, 
  Package, 
  MapPin, 
  Clock, 
  RefreshCw, 
  ArrowRight, 
  ShoppingBag,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface AccountCenterProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
  onClearHistory: () => void;
}

export default function AccountCenter({
  orders,
  onUpdateStatus,
  onClearHistory,
}: AccountCenterProps) {
  // Simulated user account details
  const [userProfile, setUserProfile] = useState<UserAccount>({
    name: 'Jane Cooper',
    email: 'vishnupriyayalamsetti@gmail.com', // Active user e-mail from metadata! Perfect personalization
    addressLine: '451 Oak Avenue, Suite B',
    city: 'San Francisco',
    postalCode: '94107',
    orderHistory: []
  });

  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>(null);

  // Cycle status function to let user play/test
  const simulateNextTrackingState = (order: Order) => {
    let nextStatus: OrderStatus;
    switch (order.status) {
      case OrderStatus.Processing:
        nextStatus = OrderStatus.Shipped;
        break;
      case OrderStatus.Shipped:
        nextStatus = OrderStatus.InTransit;
        break;
      case OrderStatus.InTransit:
        nextStatus = OrderStatus.Delivered;
        break;
      default:
        nextStatus = OrderStatus.Processing;
    }
    onUpdateStatus(order.id, nextStatus);
  };

  // Status timeline steps helper
  const getTimelineSteps = (status: OrderStatus) => {
    const statuses = [
      OrderStatus.Processing,
      OrderStatus.Shipped,
      OrderStatus.InTransit,
      OrderStatus.Delivered,
    ];
    const currentIndex = statuses.indexOf(status);

    return [
      { id: 'proc', label: 'Processing', desc: 'Case crafting & premium inspection', active: currentIndex >= 0 },
      { id: 'ship', label: 'Shipped', desc: 'Dispatched from engineering hub', active: currentIndex >= 1 },
      { id: 'transit', label: 'In Transit', desc: 'Sailing overseas with tracking link', active: currentIndex >= 2 },
      { id: 'deliv', label: 'Delivered', desc: 'Arrived at your mailbox safely', active: currentIndex >= 3 },
    ];
  };

  return (
    <div id="account-center-panel" className="bg-neutral-950 border border-neutral-900 rounded-3xl p-6 sm:p-8 max-w-7xl mx-auto w-full shadow-2xl">
      <div className="flex flex-col lg:flex-row gap-8 justify-between">
        
        {/* LEFT COLUMN: User Profile & Diagnostics */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-violet-600/5 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-4 mb-4 select-none">
              <div className="w-12 h-12 rounded-full bg-violet-900/35 border border-violet-750/40 text-violet-300 flex items-center justify-center font-bold text-lg shadow-inner">
                {userProfile.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-sans font-semibold text-white leading-tight">{userProfile.name}</h3>
                <span className="text-[10px] font-mono text-neutral-450">Verified Account Partner</span>
              </div>
            </div>

            {/* Account Metadata fields */}
            <div className="space-y-3.5 text-xs font-mono pt-4 border-t border-neutral-850">
              <div className="flex justify-between">
                <span className="text-neutral-500">EMAIL</span>
                <span className="text-neutral-200 select-all">{userProfile.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">MEMBER SINCE</span>
                <span className="text-neutral-200">JUNE 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">LOYALTY BONUS</span>
                <span className="text-violet-400 font-bold">150 CRAFT_PTS</span>
              </div>
            </div>
          </div>

          {/* Quick instructions indicator */}
          <div className="bg-neutral-900/50 border border-neutral-850 rounded-xl p-4 font-mono text-[10px] text-neutral-450 leading-relaxed space-y-2">
            <div className="flex items-center gap-1.5 text-indigo-400 font-semibold mb-1">
              <AlertCircle size={12} />
              <span>Diagnostic Simulator</span>
            </div>
            <p>Every checkout generates custom high-fidelity records on this client thread.</p>
            <p>Press the <span className="text-violet-400">"Simulate Transit Step"</span> button next to active order timeline to test shipping state changes!</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Order tracking & Historic invoices */}
        <div className="w-full lg:w-2/3 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 border-b border-neutral-850 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Package size={18} className="text-violet-400" />
              <h2 className="font-sans font-medium text-lg text-white">Order History & Tracking Center</h2>
            </div>

            {orders.length > 0 && (
              <button
                id="clear-order-history-btn"
                onClick={() => {
                  if (confirm('Clear simulated order history?')) onClearHistory();
                }}
                className="text-xs text-neutral-550 hover:text-red-400 transition-colors font-mono"
              >
                Clear History
              </button>
            )}
          </div>

          {orders.length === 0 ? (
            <div id="no-orders-state" className="py-12 border border-dashed border-neutral-850 rounded-2xl flex flex-col items-center justify-center text-center p-4">
              <div className="w-14 h-14 rounded-full bg-neutral-900/40 border border-neutral-855 flex items-center justify-center text-neutral-500 mb-4 shadow-inner">
                <ShoppingBag size={20} />
              </div>
              <h3 className="text-sm font-semibold text-neutral-300">No Orders Generated Yet</h3>
              <p className="text-xs text-neutral-500 mt-1 max-w-sm leading-relaxed">
                Add protective cases to your bag, trigger Checkout in the slider, and authorize simulated bills to review detailed timeline tracking.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((ord) => {
                const isTrackingOpen = activeTrackingOrderId === ord.id;
                const steps = getTimelineSteps(ord.status);

                return (
                  <div key={ord.id} className="bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden transition-all duration-300 hover:border-neutral-750">
                    
                    {/* Header Row of Invoice Card */}
                    <div className="p-4 bg-neutral-950/80 border-b border-neutral-850 flex flex-wrap justify-between items-center gap-4 text-xs font-mono">
                      <div className="space-y-1">
                        <span className="text-neutral-550">ORDER_ID</span>
                        <div className="text-white font-bold text-sm tracking-wider">{ord.id}</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-neutral-550">CHASSIS COUNT</span>
                        <div className="text-neutral-200">
                          {ord.items.reduce((acc, it) => acc + it.quantity, 0)} cases
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-neutral-550">TOTAL BILL</span>
                        <div className="text-violet-405 font-bold">${ord.totalPrice.toFixed(2)}</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-neutral-550">CURRENT STATE</span>
                        <div className="text-white">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${
                            ord.status === OrderStatus.Delivered 
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/40' 
                              : 'bg-violet-950 text-violet-400 border border-violet-900/40'
                          }`}>
                            {ord.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Order Details, items list & Timeline tracker */}
                    <div className="p-5 space-y-6">
                      
                      {/* Products List under this order */}
                      <div className="space-y-2">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs font-mono py-1 border-b border-neutral-950 last:border-0 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full border border-black/40 inline-block" style={{ backgroundColor: item.color.hex }} />
                              <span className="text-neutral-200">{item.quantity}x {item.design.name}</span>
                              <span className="text-neutral-550 text-[10px]">({item.brand.name} {item.model.name})</span>
                            </div>
                            <span className="text-neutral-450">${(item.priceAtPurchase * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Timeline status list section */}
                      <div className="pt-4 border-t border-neutral-950">
                        <div className="flex justify-between items-center mb-4 select-none">
                          <span className="text-[11px] font-mono text-neutral-450 uppercase tracking-widest block">Core Delivery Timeline</span>
                          
                          {/* Simulation clicker */}
                          <button
                            id={`sim-transit-${ord.id}`}
                            onClick={() => simulateNextTrackingState(ord)}
                            className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] bg-neutral-950 hover:bg-neutral-850 text-violet-405 hover:text-white rounded border border-neutral-800 transition font-mono cursor-pointer"
                          >
                            <RefreshCw size={10} className="animate-spin-slow" />
                            <span>Simulate Transit Step</span>
                          </button>
                        </div>

                        {/* Timeline Graphic horizontal dots */}
                        <div className="relative pt-2 pb-6 grid grid-cols-4 select-none">
                          
                          {/* absolute connecting bar */}
                          <div className="absolute top-5 inset-x-12 h-1 bg-neutral-850 -z-0">
                            <div 
                              className="h-full bg-violet-600 transition-all duration-500" 
                              style={{ 
                                width: ord.status === OrderStatus.Processing ? '0%' : 
                                       ord.status === OrderStatus.Shipped ? '33.3%' : 
                                       ord.status === OrderStatus.InTransit ? '66.6%' : '100%'
                              }}
                            />
                          </div>

                          {steps.map((st, sidx) => (
                            <div key={st.id} className="flex flex-col items-center text-center relative z-10">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                                st.active
                                  ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-950/40'
                                  : 'bg-neutral-900 border-neutral-800 text-neutral-500'
                              }`}>
                                {st.active && sidx < steps.findIndex(x => x.label === ord.status) ? (
                                  <CheckCircle2 size={12} className="fill-current text-violet-605 text-white" />
                                ) : (
                                  <span className="text-[10px] font-mono leading-none">{sidx + 1}</span>
                                )}
                              </div>
                              <span className={`text-[10px] font-sans font-medium mt-2 leading-none block ${st.active ? 'text-white' : 'text-neutral-500'}`}>
                                {st.label}
                              </span>
                              <span className="text-[8px] font-mono text-neutral-500 mt-1 max-w-[85px] leading-tight block">
                                {st.desc}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Extra tracking status details footer */}
                        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-855 flex flex-wrap justify-between items-center text-[10px] font-mono text-neutral-450 gap-2">
                          <span>Secure Carrier ID: <span className="text-white font-sans">{ord.trackingNumber}</span></span>
                          <span>In Transit Hub: United States Shipping Gate</span>
                        </div>

                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
