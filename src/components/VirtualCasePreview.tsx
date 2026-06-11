/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CaseDesign, CaseColor, Brand } from '../types';

interface VirtualCasePreviewProps {
  brand: Brand;
  design: CaseDesign;
  selectedColor: CaseColor;
  showBackView?: boolean;
}

export default function VirtualCasePreview({
  brand,
  design,
  selectedColor,
  showBackView = true,
}: VirtualCasePreviewProps) {
  // Determine camera position and layout based on phone brand
  const getCameraIsland = () => {
    const brandId = brand.id;

    if (brandId === 'apple') {
      return (
        <div id="camera-island-apple" className="absolute top-4 left-4 w-16 h-16 bg-neutral-900 rounded-2xl shadow-inner flex flex-wrap p-1.5 gap-1 justify-center items-center border border-neutral-800">
          <div className="w-5 h-5 bg-black rounded-full border border-neutral-700 relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
          <div className="w-5 h-5 bg-black rounded-full border border-neutral-700 relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
          <div className="w-5 h-5 bg-black rounded-full border border-neutral-700 relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
          <div className="w-2.5 h-2.5 bg-neutral-800 rounded-full absolute bottom-2.5 right-2.5" /> {/* LiDAR */}
          <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-2.5 right-2/5" /> {/* Flash */}
        </div>
      );
    }

    if (brandId === 'samsung') {
      return (
        <div id="camera-island-samsung" className="absolute top-4 left-4 flex flex-col gap-2 p-1 bg-black/40 rounded-xl">
          <div className="w-5 h-5 bg-neutral-950 rounded-full border border-neutral-800 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
          <div className="w-5 h-5 bg-neutral-950 rounded-full border border-neutral-800 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
          <div className="w-5 h-5 bg-neutral-950 rounded-full border border-neutral-800 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full" />
          </div>
        </div>
      );
    }

    if (brandId === 'google') {
      return (
        <div id="camera-island-google" className="absolute top-6 left-0 right-0 h-8 bg-neutral-900 border-y border-neutral-800 flex items-center px-6 gap-3 justify-center shadow-md">
          <div className="w-4.5 h-4.5 bg-black rounded-full border border-neutral-705" />
          <div className="w-4.5 h-4.5 bg-black rounded-full border border-neutral-705" />
          <div className="w-4.5 h-4.5 bg-black rounded-full border border-neutral-705" />
          <div className="w-1.5 h-1.5 bg-white rounded-full ml-auto" /> {/* Flash */}
        </div>
      );
    }

    // Default universal style
    return (
      <div id="camera-island-universal" className="absolute top-4 left-4 w-14 h-18 bg-neutral-950 rounded-lg shadow-md border border-neutral-800 flex flex-col p-1 gap-1 items-center">
        <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-zinc-800 rounded-full" />
        </div>
        <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-zinc-800 rounded-full" />
        </div>
        <div className="w-1 h-1 bg-neutral-700 rounded-full" />
      </div>
    );
  };

  // Build texture overlays depending on collection ID
  const getTextureStyle = () => {
    switch (design.collectionId) {
      case 'luxury':
        return (
          <div id="texture-luxury" className="absolute inset-0 opacity-40 mix-blend-overlay" style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.5) 100%), 
              url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }} />
        );
      case 'carbon-fiber':
        return (
          <div id="texture-carbon-fiber" className="absolute inset-0 opacity-80 mix-blend-overlay" style={{
            backgroundImage: `linear-gradient(45deg, #111 25%, transparent 25%), 
              linear-gradient(-45deg, #111 25%, transparent 25%), 
              linear-gradient(45deg, transparent 75%, #111 75%), 
              linear-gradient(-45deg, transparent 75%, #111 75%)`,
            backgroundSize: '4px 4px',
          }} />
        );
      case 'transparent':
        return (
          <div id="texture-transparent" className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
            {/* Mock phone body lines underneath clear case */}
            <div className="absolute top-24 w-28 h-28 rounded-full border border-white/20 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-white/10" />
            </div>
            {/* MagSafe magnetic circle layout */}
            <div className="w-14 h-14 rounded-full border-2 border-white/40 flex items-center justify-center shadow-sm relative mt-4">
              <span className="text-[7px] text-white/50 tracking-widest font-mono">CRAFT</span>
              <div className="absolute -bottom-6 w-1 h-6 bg-white/40 rounded-full" />
            </div>
            <div className="absolute inset-x-4 bottom-8 h-12 bg-neutral-900/10 border border-white/10 rounded-lg flex items-center justify-center">
              <span className="text-[6px] text-white/30 tracking-widest font-mono">CHIP A26 SECURITY</span>
            </div>
          </div>
        );
      case 'rugged':
        return (
          <div id="texture-rugged" className="absolute inset-0">
            {/* Industrial side ribs and armor lines */}
            <div className="absolute left-0 inset-y-10 w-1.5 bg-black/40 flex flex-col justify-around py-4">
              <div className="h-4 w-full bg-black/60 rounded-r" />
              <div className="h-4 w-full bg-black/60 rounded-r" />
              <div className="h-4 w-full bg-black/60 rounded-r" />
            </div>
            <div className="absolute right-0 inset-y-10 w-1.5 bg-black/40 flex flex-col justify-around py-4">
              <div className="h-4 w-full bg-black/60 rounded-l" />
              <div className="h-4 w-full bg-black/60 rounded-l" />
              <div className="h-4 w-full bg-black/60 rounded-l" />
            </div>
            {/* Center Kickstand */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-8 h-18 bg-neutral-800 rounded-md border border-neutral-600 flex flex-col items-center py-2 shadow-lg">
              <div className="w-4 h-4 rounded-full border border-neutral-500 bg-neutral-700 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-neutral-900 rounded-full" />
              </div>
              <div className="w-1 h-8 bg-neutral-900 mt-2 rounded" />
            </div>
          </div>
        );
      case 'designer':
        return (
          <div id="texture-designer" className="absolute inset-0 overflow-hidden mix-blend-screen opacity-70">
            {/* Neon circuit HUD design */}
            <div className="absolute inset-0 border-y-2 border-white/10 flex flex-col justify-between py-12 px-6">
              <div className="text-[6px] font-mono tracking-widest opacity-80" style={{ color: selectedColor.hex }}>CASE_SYS_v2.0</div>
              <div className="w-full h-0.5" style={{ background: `linear-gradient(to right, transparent, ${selectedColor.hex}, transparent)` }} />
              <div className="text-[6px] font-mono tracking-wider text-end opacity-80" style={{ color: selectedColor.hex }}>MATRIX // GRD_9</div>
            </div>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-16 h-28 border border-dashed rounded opacity-30 flex flex-col items-center justify-around py-4" style={{ borderColor: selectedColor.hex }}>
              <div className="w-2 h-2 rounded-full animate-ping duration-1000" style={{ backgroundColor: selectedColor.hex }} />
              <div className="text-[5px] font-mono" style={{ color: selectedColor.hex }}>CONNECTED</div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Color background logic (Luxury leather, clear transparent depth, neon glowing, typical dark colors)
  const getBackgroundFill = () => {
    if (design.collectionId === 'transparent') {
      // Semi-transparent colored edge glass with visible internals
      return {
        background: `rgba(20, 20, 20, 0.4)`,
        backdropFilter: 'blur(10px)',
        borderColor: selectedColor.hex + '60',
      };
    }
    return {
      backgroundColor: selectedColor.hex,
    };
  };

  return (
    <div className="relative group select-none flex items-center justify-center">
      {/* Dynamic shadow that glows matching the active color */}
      <div 
        className="absolute -inset-1 rounded-[38px] opacity-25 blur-lg transition-all duration-500 group-hover:opacity-40 group-hover:scale-102"
        style={{ backgroundColor: selectedColor.hex }}
      />

      {/* Smartphone Outer Shell Container (Main Case Body) */}
      <div 
        className="relative w-44 h-84 rounded-[36px] border-4 border-neutral-900 bg-neutral-950 shadow-2xl flex flex-col overflow-hidden transition-transform duration-500"
        style={getBackgroundFill()}
      >
        {/* Transparent Specific Phone Background color behind glass */}
        {design.collectionId === 'transparent' && (
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 to-zinc-950 -z-10" />
        )}

        {/* Top Phone Ear Speaker Slit */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-black rounded-full z-20" />

        {/* Outer Corner Bumpers for Rugged Selection */}
        {design.collectionId === 'rugged' && (
          <>
            <div className="absolute -top-0.5 -left-0.5 w-6 h-6 bg-neutral-900 rounded-br-lg rounded-tl-[36px] border border-neutral-800" />
            <div className="absolute -top-0.5 -right-0.5 w-6 h-6 bg-neutral-900 rounded-bl-lg rounded-tr-[36px] border border-neutral-800" />
            <div className="absolute -bottom-0.5 -left-0.5 w-6 h-6 bg-neutral-900 rounded-tr-lg rounded-bl-[36px] border border-neutral-800" />
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-neutral-900 rounded-tl-lg rounded-br-[36px] border border-neutral-800" />
          </>
        )}

        {/* Metallic Side buttons */}
        <div className="absolute top-20 -left-1 w-1 h-6 bg-neutral-900 rounded-r z-20 shadow-md" />
        <div className="absolute top-28 -left-1 w-1 h-5 bg-neutral-900 rounded-r z-20 shadow-md" />
        <div className="absolute top-35 -left-1 w-1 h-5 bg-neutral-900 rounded-r z-20 shadow-md" />
        <div className="absolute top-24 -right-1 w-1 h-8 bg-neutral-900 rounded-l z-20 shadow-md" />

        {/* Texture overlay of the collection material */}
        {getTextureStyle()}

        {/* Camera block cutouts */}
        {getCameraIsland()}

        {/* Brand Stamp Watermark at Footer of phone */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70">
          <span className="text-[8px] font-sans tracking-[0.2em] font-semibold text-neutral-200">CASE_CRAFT</span>
          <span className="text-[5px] font-mono text-neutral-400 mt-0.5">{design.protectionLevel.toUpperCase()} PROTECTION</span>
        </div>
      </div>
    </div>
  );
}
