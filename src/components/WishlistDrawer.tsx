/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WishlistItem } from '../types';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: WishlistItem[];
  onRemoveItem: (itemId: string) => void;
  onMoveToCart: (item: WishlistItem) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveItem,
  onMoveToCart,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div id="wishlist-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-xs flex justify-end animate-fade-in" onClick={onClose}>
      <div 
        id="wishlist-drawer"
        className="w-full max-w-md bg-neutral-900 border-l border-neutral-805 h-full flex flex-col justify-between shadow-2xl relative animate-slide-left overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-850 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-rose-500 fill-current" />
            <span className="font-sans font-medium text-lg text-white font-sans">Your Saved Favorites</span>
            <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-[10px] font-mono text-neutral-350">
              {wishlistItems.length} styles
            </span>
          </div>

          <button
            id="close-wishlist-btn"
            onClick={onClose}
            className="p-1 px-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition t-xs font-mono"
          >
            Close Saved [X]
          </button>
        </div>

        {/* List of Saved Items */}
        <div className="flex-1 p-6 space-y-6 max-h-[calc(100vh-100px)] overflow-y-auto">
          {wishlistItems.length === 0 ? (
            <div id="empty-wishlist" className="py-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-neutral-950 border border-neutral-850 flex items-center justify-center text-neutral-500 mb-4 shadow-inner">
                <Heart size={26} className="text-neutral-605" />
              </div>
              <h3 className="text-md font-sans text-neutral-300">Your wishlist is empty</h3>
              <p className="text-neutral-550 text-xs mt-2 max-w-xs leading-relaxed font-sans">
                Save case designs you customize in the showroom so you can compare finishes, compatibility, and fit later!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-850 flex gap-4 relative">
                  
                  {/* Min Preview */}
                  <div className="w-12 h-20 rounded-xl border border-neutral-805 flex flex-col items-center justify-center relative shadow-inner shrink-0" style={{ backgroundColor: item.color.hex }}>
                    <div className="w-3 h-3 rounded-full bg-neutral-900 border border-neutral-800 absolute top-5" />
                    <span className="text-[5px] font-mono text-white/50 tracking-wider absolute bottom-1.5 font-bold">CRAFT</span>
                  </div>

                  {/* Descriptions block */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-1">
                        <h4 className="text-xs font-semibold text-white leading-tight font-sans">
                          {item.design.name}
                        </h4>
                        <button
                          id={`remove-wishlist-${item.id}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="text-neutral-500 hover:text-red-400 p-1 rounded transition"
                          title="Remove from favorites"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <p className="text-[10px] text-neutral-450 font-mono mt-1">
                        Model: <span className="text-neutral-200">{item.model.name}</span>
                      </p>
                      <p className="text-[10px] text-neutral-450 font-mono">
                        Color: <span className="text-neutral-200">{item.color.name}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2">
                      <span className="font-mono text-xs text-white font-medium">
                        ${item.design.price.toFixed(2)}
                      </span>

                      <button
                        id={`move-wishlist-to-cart-${item.id}`}
                        onClick={() => onMoveToCart(item)}
                        className="px-3 py-1.5 bg-violet-650 hover:bg-violet-600 text-white rounded-lg text-[10px] font-mono flex items-center gap-1 transition"
                      >
                        <ShoppingBag size={11} />
                        <span>Add To Bag</span>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
