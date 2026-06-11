/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Brand, PhoneModel, Collection, CaseDesign, Review } from './types';

export const BRANDS: Brand[] = [
  { id: 'apple', name: 'Apple', logo: 'Apple' },
  { id: 'samsung', name: 'Samsung', logo: 'Smartphone' },
  { id: 'google', name: 'Google Pixel', logo: 'Target' },
  { id: 'oneplus', name: 'OnePlus', logo: 'PlusCircle' },
  { id: 'nothing', name: 'Nothing', logo: 'HelpCircle' },
  { id: 'xiaomi', name: 'Xiaomi', logo: 'Zap' },
  { id: 'oppo', name: 'Oppo', logo: 'CircleDot' },
  { id: 'vivo', name: 'Vivo', logo: 'Flame' },
  { id: 'motorola', name: 'Motorola', logo: 'Compass' },
  { id: 'realme', name: 'Realme', logo: 'Award' },
];

export const MODELS: PhoneModel[] = [
  // Apple
  { id: 'iphone-16-pro-max', brandId: 'apple', name: 'iPhone 16 Pro Max' },
  { id: 'iphone-16-pro', brandId: 'apple', name: 'iPhone 16 Pro' },
  { id: 'iphone-16', brandId: 'apple', name: 'iPhone 16' },
  { id: 'iphone-15-pro-max', brandId: 'apple', name: 'iPhone 15 Pro Max' },
  { id: 'iphone-15-pro', brandId: 'apple', name: 'iPhone 15 Pro' },
  // Samsung
  { id: 'galaxy-s24-ultra', brandId: 'samsung', name: 'Galaxy S24 Ultra' },
  { id: 'galaxy-s24-plus', brandId: 'samsung', name: 'Galaxy S24+' },
  { id: 'galaxy-s24', brandId: 'samsung', name: 'Galaxy S24' },
  { id: 'galaxy-z-fold-6', brandId: 'samsung', name: 'Galaxy Z Fold 6' },
  { id: 'galaxy-s23-ultra', brandId: 'samsung', name: 'Galaxy S23 Ultra' },
  // Google
  { id: 'pixel-9-pro-xl', brandId: 'google', name: 'Pixel 9 Pro XL' },
  { id: 'pixel-9-pro', brandId: 'google', name: 'Pixel 9 Pro' },
  { id: 'pixel-9', brandId: 'google', name: 'Pixel 9' },
  { id: 'pixel-8-pro', brandId: 'google', name: 'Pixel 8 Pro' },
  // OnePlus
  { id: 'oneplus-12', brandId: 'oneplus', name: 'OnePlus 12' },
  { id: 'oneplus-12r', brandId: 'oneplus', name: 'OnePlus 12R' },
  { id: 'oneplus-11', brandId: 'oneplus', name: 'OnePlus 11' },
  // Nothing
  { id: 'nothing-phone-2', brandId: 'nothing', name: 'Nothing Phone (2)' },
  { id: 'nothing-phone-2a', brandId: 'nothing', name: 'Nothing Phone (2a)' },
  // Xiaomi
  { id: 'xiaomi-14-ultra', brandId: 'xiaomi', name: 'Xiaomi 14 Ultra' },
  { id: 'xiaomi-14', brandId: 'xiaomi', name: 'Xiaomi 14' },
  { id: 'redmi-note-13-pro', brandId: 'xiaomi', name: 'Redmi Note 13 Pro' },
  // Oppo
  { id: 'find-x7-ultra', brandId: 'oppo', name: 'Find X7 Ultra' },
  { id: 'reno-11-pro', brandId: 'oppo', name: 'Reno 11 Pro' },
  // Vivo
  { id: 'x100-pro', brandId: 'vivo', name: 'X100 Pro' },
  { id: 'v30-pro', brandId: 'vivo', name: 'V30 Pro' },
  // Motorola
  { id: 'edge-50-pro', brandId: 'motorola', name: 'Edge 50 Pro' },
  { id: 'razr-50-ultra', brandId: 'motorola', name: 'Razr 50 Ultra' },
  // Realme
  { id: 'gt-6', brandId: 'realme', name: 'GT 6' },
  { id: 'realme-12-pro-plus', brandId: 'realme', name: 'Realme 12 Pro+' },
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'luxury',
    name: 'Luxury Collection',
    description: 'Premium textured leathers, metallic trims, and elegant executive design.',
    badge: 'Executive',
    image: 'bg-gradient-to-br from-amber-950 via-neutral-900 to-black',
  },
  {
    id: 'transparent',
    name: 'Transparent Collection',
    description: 'Ultra-clear hybrid cases designed to exhibit your device’s native brilliance.',
    badge: 'Pure Clarity',
    image: 'bg-gradient-to-br from-slate-800 via-zinc-950 to-neutral-900',
  },
  {
    id: 'rugged',
    name: 'Rugged Collection',
    description: 'Military-grade shock protection with reinforced corners and impact matrices.',
    badge: 'Mil-Spec Drop Tested',
    image: 'bg-gradient-to-br from-red-950 via-neutral-900 to-zinc-950',
  },
  {
    id: 'carbon-fiber',
    name: 'Carbon Fiber Collection',
    description: 'Genuine aerospace aramid fibers woven for ultra-light durability and grip.',
    badge: 'Aerospace Grade',
    image: 'bg-gradient-to-br from-neutral-800 via-neutral-900 to-black',
  },
  {
    id: 'designer',
    name: 'Designer Collection',
    description: 'Unique custom prints, holographic shifting plates, and trendy artistic patterns.',
    badge: 'Limited Edition',
    image: 'bg-gradient-to-br from-purple-950 via-indigo-950 to-zinc-950',
  },
];

export const CASE_DESIGNS: CaseDesign[] = [
  // Luxury Collection
  {
    id: 'monarch-leather',
    name: 'Monarch Executive Leather',
    collectionId: 'luxury',
    description: 'Hand-sculpted full-grain top-tier leather bounded with dynamic anodized alloy side buttons and visual accents. Fits like a tailored suit for your phone.',
    price: 59.99,
    rating: 4.9,
    reviewsCount: 148,
    materials: ['Full-Grain Nappa Leather', 'TPU Shock Bumper', 'CNC Aluminum Accents'],
    protectionLevel: 'Balanced',
    features: ['MagSafe / Qi compatible', '10ft drop certified', 'Raised camera bezel', 'Natural leather aging patina'],
    colors: [
      { id: 'cognac', name: 'Cognac Brown', hex: '#8B5A2B' },
      { id: 'obsidian', name: 'Midnight Obsidian', hex: '#1C1C1C' },
      { id: 'forest', name: 'Imperial Emerald', hex: '#1B4D3E' },
    ],
  },
  {
    id: 'metropolitan-suede',
    name: 'Metropolitan Alcantara',
    collectionId: 'luxury',
    description: 'Soft-touch premium Italian Alcantara micro-suede tailored perfectly to surround your phone. Water-repellent, breathable, and highly luxurious.',
    price: 64.99,
    rating: 4.8,
    reviewsCount: 92,
    materials: ['Genuine Italian Alcantara', 'Impact Absorbing Polycarbonate'],
    protectionLevel: 'Balanced',
    features: ['Plush microfiber interior lining', 'Anti-slip tactile grip', 'Wireless charging friendly'],
    colors: [
      { id: 'slate', name: 'Slate Gray', hex: '#4A5568' },
      { id: 'navy', name: 'Royal Navy', hex: '#1A365D' },
      { id: 'crimson', name: 'Burgundy Crimson', hex: '#581845' },
    ],
  },

  // Transparent Collection
  {
    id: 'crystal-glimmer',
    name: 'Crystal Clear Air',
    collectionId: 'transparent',
    description: 'Non-yellowing UV-resistant ultra-clear hybrid case. Perfect optical clarity allows your original phone design and color to shine brightly.',
    price: 29.99,
    rating: 4.7,
    reviewsCount: 310,
    materials: ['Bayer TPU Polymer', 'Optically Clear Polycarbonate Backing'],
    protectionLevel: 'Sleek',
    features: ['Anti-yellowing UV protection shield', 'Microdot anti-watermark technology', 'Super slim profile'],
    colors: [
      { id: 'pure-clear', name: 'Diamond Clear', hex: '#E2E8F0' },
      { id: 'smoke-clear', name: 'Tinted Smoke Noir', hex: '#2D3748' },
      { id: 'glitter-clear', name: 'Shimmering Stardust', hex: '#EDF2F7' },
    ],
  },

  // Rugged Collection
  {
    id: 'vanguard-armored',
    name: 'Vanguard Exo-Armor',
    collectionId: 'rugged',
    description: 'Extreme heavy-duty dual-layer engineering. Features a shock-absorbing inner TPU sleeve and a rugged exoskeleton polycarbonate exterior with a built-in metal ring kickstand.',
    price: 44.99,
    rating: 4.9,
    reviewsCount: 215,
    materials: ['Hyper-impact TPU', 'Reinforced Polycarbonate shell', 'Anodized Steel Kickstand'],
    protectionLevel: 'Maximum',
    features: ['Military-standard 810G 20ft drop test approved', 'Tactical non-slip honeycomb grip sides', 'Built-in 360° rotation kickstand', 'Magnetic car-mount compatible plate'],
    colors: [
      { id: 'tactical-black', name: 'Tactical Blackout', hex: '#121212' },
      { id: 'military-green', name: 'Olive Drab Green', hex: '#3E4A3E' },
      { id: 'gunmetal', name: 'Gunmetal Titanium', hex: '#343A40' },
    ],
  },
  {
    id: 'glacier-shield',
    name: 'Glacier Solid Bumper',
    collectionId: 'rugged',
    description: 'Thick impact gel outer bumper engineered with internal air pockets to cushion severe corner direct hits. High durability, heavy coverage, pristine tactile buttons.',
    price: 39.99,
    rating: 4.8,
    reviewsCount: 184,
    materials: ['D3O-Grade Bio-Plastics', 'Hex-Grid TPU Corner Cushions'],
    protectionLevel: 'Heavy Duty',
    features: ['15ft extreme drop protection', 'Antimicrobial surface shield', 'Perfect 1.5mm raised screen & camera walls'],
    colors: [
      { id: 'arctic-white', name: 'Frosted Arctic Blue', hex: '#A5F3FC' },
      { id: 'neon-orange', name: 'Siren Orange', hex: '#EA580C' },
      { id: 'midnight-blue', name: 'Deep Space Navy', hex: '#1E293B' },
    ],
  },

  // Carbon Fiber Collection
  {
    id: 'stealth-aramid',
    name: 'Stealth-600D Aramid',
    collectionId: 'carbon-fiber',
    description: 'Engineered using 100% genuine aerospace-grade 600D Aramid fiber. Five times stronger than steel of equivalent weight, yet incredibly thin and lightweight.',
    price: 69.99,
    rating: 4.95,
    reviewsCount: 420,
    materials: ['Genuine 600D Aramid (Kevlar)', 'Ultra-thin vacuum formed framework'],
    protectionLevel: 'Sleek',
    features: ['Only 0.75mm thick & 11g lightweight', 'Exquisite 3D weave textured tactile hand feel', 'Zero GPS/Wi-Fi/Bluetooth signals interference', 'MagSafe integrated magnet ring'],
    colors: [
      { id: 'carbon-classic', name: 'Classic Twill black', hex: '#262626' },
      { id: 'carbon-red', name: 'Crimson Infused Twill', hex: '#7F1D1D' },
      { id: 'carbon-gold', name: 'Gold Sunset Twill', hex: '#78350F' },
    ],
  },

  // Designer Collection
  {
    id: 'cyberpunk-matrix',
    name: 'Matrix Syndicate HUD',
    collectionId: 'designer',
    description: 'Glow-in-the-dark fluorescent cyberpunk circuitry printed onto metallic sheets with shimmering refraction lines. An incredible retro-futuristic aesthetic.',
    price: 34.99,
    rating: 4.85,
    reviewsCount: 165,
    materials: ['Anti-scratch hardened PET plate', 'Tempered Acrylic core', 'Luminescent ink coating'],
    protectionLevel: 'Balanced',
    features: ['Luminescence charges under sunlight/UV', 'Vibrant high-definition digital colors', 'Impact resistant outer frame'],
    colors: [
      { id: 'neon-cyber', name: 'Glitch Acid Green', hex: '#4ADE80' },
      { id: 'neon-magenta', name: 'Netrunner Cyber Pink', hex: '#EC4899' },
      { id: 'neon-cyan', name: 'Grid Runner Blue', hex: '#06B6D4' },
    ],
  },
  {
    id: 'terrazzo-luxe',
    name: 'Golden Terrazzo Flecks',
    collectionId: 'designer',
    description: 'Chic modern terrazzo pattern featuring actual embedded sparkling gold flakes and marble chips. Perfect combination of art and premium structure.',
    price: 34.99,
    rating: 4.75,
    reviewsCount: 104,
    materials: ['Flexible liquid-silicone', 'Embedded metallic flaking sheets'],
    protectionLevel: 'Sleek',
    features: ['Soft liquid silicone exterior skin', 'Microfiber non-scratch inside bed', 'Charming custom designer art print'],
    colors: [
      { id: 'pink-marble', name: 'Blush & Gold Marble', hex: '#FBCFE8' },
      { id: 'sage-terrazzo', name: 'Sage & Gold Granite', hex: '#CCFBF1' },
      { id: 'white-quartz', name: 'Alabaster Quartz flecks', hex: '#F8FAFC' },
    ],
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Elena R.',
    rating: 5,
    date: '2026-05-18',
    comment: 'The Monarch leather smells and feels so rich. Standard cases look cheap compared to this. Fits my iPhone 16 Pro absolutely perfectly. Highly recommended!',
    verified: true,
    model: 'iPhone 16 Pro',
  },
  {
    id: 'rev-2',
    author: 'Marcus Vance',
    rating: 5,
    date: '2026-05-29',
    comment: 'Stealth-600D carbon fiber case is mind-blowingly thin. It literally adds no bulk to my Galaxy S24 Ultra, but makes it ten times less slippery. The MagSafe click is super strong.',
    verified: true,
    model: 'Galaxy S24 Ultra',
  },
  {
    id: 'rev-3',
    author: 'Tariq K.',
    rating: 4,
    date: '2026-06-03',
    comment: 'Vanguard Exo-Armor saved my brand new Nothing Phone (2) from a concrete workspace drop yesterday. Zero damage to the device. Built like a spacecraft!',
    verified: true,
    model: 'Nothing Phone (2)',
  },
  {
    id: 'rev-4',
    author: 'Sophia Chen',
    rating: 5,
    date: '2026-06-09',
    comment: 'Bought the Terrazzo Blush case for my Google Pixel 9. The golden speckles glint beautifully in normal daylight! Super soft silicone grip.',
    verified: true,
    model: 'Pixel 9 Pro XL',
  }
];
