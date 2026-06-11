/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CaseDesign, CaseColor, Brand, PhoneModel } from '../types';
import VirtualCasePreview from './VirtualCasePreview';
import { Sparkles, Star, ChevronRight, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  design: CaseDesign;
  brand: Brand;
  model: PhoneModel;
  onViewDetails: (design: CaseDesign, color: CaseColor) => void;
  onInstantAdd: (design: CaseDesign, color: CaseColor) => void;
}

export default function ProductCard({
  design,
  brand,
  model,
  onViewDetails,
  onInstantAdd,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<CaseColor>(design.colors[0]);

  return (
    <div id={`product-card-${design.id}`} className="group bg-[#0E0E10] border border-white/10 hover:border-indigo-500/60 rounded-sm p-5 flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-2xl">
      
      {/* Visual Header Grid */}
      <div className="flex justify-between items-start gap-2 mb-3">
        <span className="px-2.5 py-0.5 text-[9px] font-mono tracking-wider text-indigo-400 bg-indigo-950/40 border border-indigo-900/35 rounded-sm uppercase">
          {design.protectionLevel} PROTECTION
        </span>
        <div className="flex items-center gap-1 text-amber-500 text-xs bg-black/40 px-2 py-0.5 rounded-sm border border-white/10">
          <Star size={11} className="fill-current" />
          <span className="font-mono">{design.rating.toFixed(2)}</span>
        </div>
      </div>

      {/* Case Preview Platform */}
      <div className="py-6 my-2 bg-[#050505] rounded-sm relative overflow-hidden flex items-center justify-center border border-white/5">
        <div className="absolute inset-0 bg-radial-gradient from-white/5 via-transparent to-transparent opacity-85" />
        <div className="scale-90 duration-500 group-hover:scale-95 group-hover:rotate-1">
          <VirtualCasePreview 
            brand={brand} 
            design={design} 
            selectedColor={selectedColor} 
          />
        </div>
      </div>

      {/* Product Details Block */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Collection Name Tag */}
          <span className="text-[9px] uppercase tracking-widest text-[#818cf8] font-semibold font-mono">
            {design.collectionId.replace('-', ' ')}
          </span>
          <h3 className="text-base font-serif font-light text-white group-hover:text-indigo-400 mt-1 leading-tight line-clamp-1 transition-colors">
            {design.name}
          </h3>
          <p className="text-xs text-white/50 font-light line-clamp-2 mt-2 leading-relaxed">
            {design.description}
          </p>
        </div>

        {/* Color Palette Swatches */}
        <div className="mt-4">
          <span className="text-[10px] font-mono text-neutral-400 block mb-2">
            Finish: <span className="text-neutral-200">{selectedColor.name}</span>
          </span>
          <div className="flex items-center gap-2">
            {design.colors.map((color) => (
              <button
                id={`swatch-${design.id}-${color.id}`}
                key={color.id}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full border-2 transition-all duration-300 relative flex items-center justify-center`}
                style={{ 
                  backgroundColor: color.hex,
                  borderColor: selectedColor.id === color.id ? '#ffffff' : 'transparent',
                  boxShadow: selectedColor.id === color.id ? `0 0 8px ${color.hex}` : 'none'
                }}
                title={color.name}
              >
                {selectedColor.id === color.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-scale-up" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Purchase Tier */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono">Unit Price</span>
            <span className="text-xl font-mono font-medium text-white">${design.price.toFixed(2)}</span>
          </div>

          <div className="flex gap-2">
            {/* Quick Add icon */}
            <button
              id={`quick-add-${design.id}`}
              onClick={() => onInstantAdd(design, selectedColor)}
              className="p-2.5 rounded-sm bg-black/40 hover:bg-[#0E0E10] text-neutral-300 hover:text-white border border-white/10 hover:border-white/20 transition-all cursor-pointer"
              title="Quick Add to Cart"
            >
              <ShoppingBag size={15} />
            </button>
            {/* View full page trigger */}
            <button
              id={`view-details-${design.id}`}
              onClick={() => onViewDetails(design, selectedColor)}
              className="px-4 py-2 text-[10px] font-bold tracking-widest uppercase rounded-sm bg-indigo-600 hover:bg-indigo-700 text-white transition-all shadow-md active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              Configure
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
