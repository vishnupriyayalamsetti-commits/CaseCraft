/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Brand } from '../types';
import { BRANDS } from '../data';
import { 
  Smartphone, 
  HelpCircle, 
  Flame, 
  Award, 
  Compass, 
  Zap, 
  PlusCircle, 
  CircleDot, 
  Target,
  CheckCircle2
} from 'lucide-react';

interface BrandShowcaseProps {
  onSelectBrand: (brand: Brand) => void;
  selectedBrandId?: string;
}

// Map custom logos
const getBrandIcon = (logoName: string, size = 26) => {
  switch (logoName) {
    case 'Apple':
      return (
        <span className="font-sans font-bold text-xl tracking-tight leading-none text-neutral-300">
          
        </span>
      );
    case 'Smartphone':
      return <Smartphone size={size} className="text-blue-400 group-hover:scale-110 duration-200" />;
    case 'Target':
      return <Target size={size} className="text-purple-400 group-hover:scale-110 duration-200" />;
    case 'PlusCircle':
      return <PlusCircle size={size} className="text-red-400 group-hover:scale-110 duration-200" />;
    case 'HelpCircle':
      return <HelpCircle size={size} className="text-zinc-300 group-hover:scale-110 duration-200" />;
    case 'Zap':
      return <Zap size={size} className="text-orange-400 group-hover:scale-110 duration-200" />;
    case 'CircleDot':
      return <CircleDot size={size} className="text-cyan-400 group-hover:scale-110 duration-200" />;
    case 'Flame':
      return <Flame size={size} className="text-rose-400 group-hover:scale-110 duration-200" />;
    case 'Compass':
      return <Compass size={size} className="text-sky-400 group-hover:scale-110 duration-200" />;
    case 'Award':
      return <Award size={size} className="text-amber-400 group-hover:scale-110 duration-200" />;
    default:
      return <Smartphone size={size} className="text-neutral-400" />;
  }
};

export default function BrandShowcase({ onSelectBrand, selectedBrandId }: BrandShowcaseProps) {
  return (
    <div id="brand-showcase-section" className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 max-w-7xl mx-auto w-full shadow-2xl">
      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-xs uppercase tracking-widest text-violet-405 font-mono">SUPPORTED MANUFACTURERS</span>
        <h2 className="text-2xl sm:text-3xl font-sans font-medium text-white tracking-tight mt-1">
          Universal Precision Fit
        </h2>
        <p className="text-neutral-400 text-sm mt-3">
          We engineer dynamic fit tolerances specifically matching each flagship layout. No generic sizing, just absolute precision.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {BRANDS.map((brand) => {
          const isActive = selectedBrandId === brand.id;
          return (
            <button
              id={`brand-btn-${brand.id}`}
              key={brand.id}
              onClick={() => onSelectBrand(brand)}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 relative ${
                isActive
                  ? 'bg-neutral-900 border-violet-500 shadow-md shadow-violet-950/20 text-white'
                  : 'bg-neutral-900/50 hover:bg-neutral-900 border-neutral-850 hover:border-neutral-700 text-neutral-400 hover:text-white'
              }`}
            >
              {isActive && (
                <div className="absolute top-2 right-2 text-violet-400">
                  <CheckCircle2 size={14} className="fill-current text-violet-500 text-slate-900" />
                </div>
              )}
              {/* Dynamic brand graphic badge */}
              <div className="w-12 h-12 rounded-xl bg-neutral-950 flex items-center justify-center mb-3 shadow-inner group-hover:bg-neutral-900 border border-neutral-800 transition-colors">
                {getBrandIcon(brand.logo)}
              </div>
              <span className="text-xs font-mono tracking-wider font-medium font-sans">
                {brand.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-neutral-900 flex flex-wrap justify-center items-center gap-6 text-xs text-neutral-500 font-mono">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> 100% Signal Friendly
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Heat Dissipating Structures
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Exact Port Calibrations
        </span>
      </div>
    </div>
  );
}
