/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Brand, PhoneModel, CaseDesign, CaseColor } from '../types';
import { BRANDS, MODELS, CASE_DESIGNS } from '../data';
import ProductCard from './ProductCard';
import { Smartphone, ChevronRight, HelpCircle, ArrowRight, Grid, Filter } from 'lucide-react';

interface ModelFinderProps {
  onViewDetails: (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => void;
  onInstantAdd: (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => void;
  initialBrandId?: string;
}

export default function ModelFinder({ onViewDetails, onInstantAdd, initialBrandId }: ModelFinderProps) {
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedModel, setSelectedModel] = useState<PhoneModel | null>(null);
  const [filterCollection, setFilterCollection] = useState<string>('all');

  // Sync initial brand from hero selection or other click-throughs
  useEffect(() => {
    if (initialBrandId) {
      const match = BRANDS.find(b => b.id === initialBrandId);
      if (match) {
        setSelectedBrand(match);
        // Clean previous selected model if it belongs to another brand
        if (selectedModel && selectedModel.brandId !== initialBrandId) {
          setSelectedModel(null);
        }
      }
    }
  }, [initialBrandId]);

  // Reset model when brand changes
  const handleBrandChange = (brand: Brand) => {
    setSelectedBrand(brand);
    setSelectedModel(null);
  };

  // Get active models for brand
  const activeModels = selectedBrand 
    ? MODELS.filter(m => m.brandId === selectedBrand.id) 
    : [];

  // Filter case designs by current category
  const filteredCases = CASE_DESIGNS.filter(c => {
    if (filterCollection === 'all') return true;
    return c.collectionId === filterCollection;
  });

  return (
    <div id="phone-model-finder" className="bg-[#0E0E10] border border-white/10 rounded-xl p-6 sm:p-10 max-w-7xl mx-auto w-full shadow-2xl relative">
      <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 rounded-full blur-3xl" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#818cf8] font-mono font-semibold">MODEL DETECTOR</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight mt-1">
            Phone Model Finder
          </h2>
          <p className="text-white/60 text-sm mt-1 font-light">
            Choose your device brand and model to filter available premium cases.
          </p>
        </div>

        {/* Clear Filter button if something selected */}
        {(selectedBrand || selectedModel) && (
          <button
            id="clear-finder-btn"
            onClick={() => {
              setSelectedBrand(null);
              setSelectedModel(null);
              setFilterCollection('all');
            }}
            className="text-xs text-indigo-400 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-indigo-400 transition-colors font-mono"
          >
            Reset Finder
          </button>
        )}
      </div>

      {/* Selector Workflow Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 pb-6 border-b border-white/10">
        
        {/* STEP 1: Select Brand */}
        <div className="flex flex-col">
          <label className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase mb-3 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-indigo-950/40 text-indigo-400 border border-indigo-900/30 flex items-center justify-center text-[10px]">1</span>
            Select Brand
          </label>
          <div className="relative">
            <select
              id="brand-finder-select"
              value={selectedBrand?.id || ''}
              onChange={(e) => {
                const b = BRANDS.find(brand => brand.id === e.target.value);
                if (b) handleBrandChange(b);
              }}
              className="w-full px-4 py-3.5 bg-black/40 hover:bg-neutral-900 border border-white/10 focus:border-indigo-500 rounded-sm text-neutral-205 text-sm focus:outline-none transition-colors cursor-pointer appearance-none shadow"
            >
              <option value="" disabled>-- Pick Manufacturer --</option>
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-neutral-400">
              <ChevronRight size={16} className="rotate-90" />
            </div>
          </div>

          {/* Quick inline badges for brand selection */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {BRANDS.slice(0, 5).map((b) => (
              <button
                id={`quick-brand-tag-${b.id}`}
                key={b.id}
                onClick={() => handleBrandChange(b)}
                className={`px-3 py-1.5 text-xs rounded-sm font-mono transition-all duration-200 border ${
                  selectedBrand?.id === b.id
                    ? 'bg-indigo-950/40 text-white border-indigo-500'
                    : 'bg-black/30 text-neutral-400 border-white/10 hover:border-white/20'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        {/* STEP 2: Select Model */}
        <div className="flex flex-col">
          <label className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase mb-3 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-indigo-950/40 text-indigo-400 border border-indigo-900/30 flex items-center justify-center text-[10px]">2</span>
            Select Model
          </label>
          {selectedBrand ? (
            <div className="relative">
              <select
                id="model-finder-select"
                value={selectedModel?.id || ''}
                onChange={(e) => {
                  const m = activeModels.find(model => model.id === e.target.value);
                  if (m) setSelectedModel(m);
                }}
                className="w-full px-4 py-3.5 bg-black/40 hover:bg-neutral-900 border border-white/10 focus:border-indigo-500 rounded-sm text-neutral-205 text-sm focus:outline-none transition-colors cursor-pointer appearance-none shadow animate-fade-in"
              >
                <option value="">-- Choose Phone Model --</option>
                {activeModels.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-neutral-400">
                <ChevronRight size={16} className="rotate-90" />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-neutral-550 font-mono bg-[#050505]/45 px-4 py-4 rounded-sm border border-white/10 leading-relaxed">
              <Smartphone size={16} className="text-neutral-600 shrink-0" />
              <span>Please pick a brand first to unlock compatible models.</span>
            </div>
          )}

          {/* Quick Model Badges when brand selected */}
          {selectedBrand && activeModels.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3 max-h-24 overflow-y-auto">
              {activeModels.map((m) => (
                <button
                  id={`quick-model-tag-${m.id}`}
                  key={m.id}
                  onClick={() => setSelectedModel(m)}
                  className={`px-3 py-1.5 text-xs rounded-sm font-mono transition-all duration-200 border ${
                    selectedModel?.id === m.id
                      ? 'bg-indigo-950/40 text-white border-indigo-500'
                      : 'bg-black/30 text-neutral-400 border-white/10 hover:border-white/20'
                  }`}
                >
                  {m.name.replace(selectedBrand.name, '').trim() || m.name}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* FILTER COLLECTION / COLLECTIONS ACCORDION & CUSTOM CASES RESULTS */}
      {selectedBrand && selectedModel ? (
        <div id="finder-results-box" className="animate-fade-in">
          {/* Header row for compatible cases */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-mono text-neutral-300">
                Found <span className="text-[#818cf8] font-bold">{filteredCases.length}</span> Premium Case styles for <span className="text-white border-b border-indigo-500 font-semibold">{selectedModel.name}</span>
              </span>
            </div>

            {/* Quick Collections Filter */}
            <div className="flex gap-1.5 overflow-x-auto max-w-full pb-1">
              {[
                { id: 'all', label: 'All Styles' },
                { id: 'luxury', label: 'Luxury' },
                { id: 'transparent', label: 'Transparent' },
                { id: 'rugged', label: 'Rugged' },
                { id: 'carbon-fiber', label: 'Carbon' },
                { id: 'designer', label: 'Art prints' },
              ].map((styleTab) => (
                <button
                  id={`style-tab-${styleTab.id}`}
                  key={styleTab.id}
                  onClick={() => setFilterCollection(styleTab.id)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                    filterCollection === styleTab.id
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'bg-black/30 hover:bg-neutral-900 text-white/50 border border-white/5 hover:text-white'
                  }`}
                >
                  {styleTab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cases grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((design) => (
              <ProductCard
                key={design.id}
                design={design}
                brand={selectedBrand!}
                model={selectedModel!}
                onViewDetails={(des, col) => onViewDetails(des, col, selectedBrand!, selectedModel!)}
                onInstantAdd={(des, col) => onInstantAdd(des, col, selectedBrand!, selectedModel!)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div id="finder-placeholder" className="py-12 bg-black/20 border border-dashed border-white/10 rounded-sm flex flex-col items-center justify-center text-center px-4">
          <div className="w-14 h-14 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center text-neutral-400 mb-4 animate-pulse">
            <Smartphone size={24} />
          </div>
          <h3 className="text-lg font-serif font-light text-white">Unlock Available Showcase</h3>
          <p className="text-[#F5F5F5]/60 text-xs sm:text-sm mt-1 max-w-md font-light">
            Once you pick a brand and model, CaseCraft dynamically unlocks case options crafted specifically for your phone layout.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-indigo-400 mt-4 font-mono">
            <span>Select Brand & Model to start</span>
            <ArrowRight size={12} />
          </div>
        </div>
      )}
    </div>
  );
}
