/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CaseDesign, CaseColor, Brand, PhoneModel, Review } from '../types';
import { BRANDS, MODELS, MOCK_REVIEWS } from '../data';
import VirtualCasePreview from './VirtualCasePreview';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Cpu, 
  Truck, 
  HelpCircle, 
  Sparkles, 
  Plus, 
  Minus, 
  Share2, 
  Heart,
  MessageSquare, 
  CheckCircle,
  ThumbsUp
} from 'lucide-react';

interface ProductDetailModalProps {
  design: CaseDesign;
  initialColor: CaseColor;
  initialBrand: Brand;
  initialModel: PhoneModel;
  onClose: () => void;
  onAddToCart: (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel, qty: number) => void;
  onAddToWishlist: (design: CaseDesign, color: CaseColor, brand: Brand, model: PhoneModel) => void;
  isWishlisted: boolean;
}

export default function ProductDetailModal({
  design,
  initialColor,
  initialBrand,
  initialModel,
  onClose,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
}: ProductDetailModalProps) {
  // Configured smartphone states
  const [activeBrand, setActiveBrand] = useState<Brand>(initialBrand);
  const [activeModel, setActiveModel] = useState<PhoneModel>(initialModel);
  const [selectedColor, setSelectedColor] = useState<CaseColor>(initialColor);
  const [quantity, setQuantity] = useState<number>(1);
  
  // Review listing states
  const [reviewsList, setReviewsList] = useState<Review[]>(() => {
    return MOCK_REVIEWS.filter(r => r.id !== ''); // keep initial reviews
  });
  
  // Custom reviews submission states
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState(false);
  const [commentError, setCommentError] = useState('');

  // Update active model list matching brand
  const compatibleModels = MODELS.filter(m => m.brandId === activeBrand.id);

  const handleBrandChange = (brandId: string) => {
    const matchedBrand = BRANDS.find(b => b.id === brandId);
    if (matchedBrand) {
      setActiveBrand(matchedBrand);
      // Automatically default first model compatibility
      const firstModel = MODELS.find(m => m.brandId === brandId);
      if (firstModel) setActiveModel(firstModel);
    }
  };

  const handleModelChange = (modelId: string) => {
    const matchedModel = MODELS.find(m => m.id === modelId);
    if (matchedModel) {
      setActiveModel(matchedModel);
    }
  };

  // Upvote reviews simulation
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});
  const toggleLikeReview = (id: string) => {
    setLikedReviews(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Submit dynamic user reviews
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim()) {
      setCommentError('Please fill out your name.');
      return;
    }
    if (!newReviewComment.trim() || newReviewComment.length < 5) {
      setCommentError('Comment must be at least 5 characters.');
      return;
    }

    const reviewObj: Review = {
      id: `user-rev-${Date.now()}`,
      author: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      verified: true,
      model: activeModel.name,
    };

    setReviewsList(prev => [reviewObj, ...prev]);
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setCommentError('');
    setReviewSuccessMsg(true);
    setTimeout(() => {
      setReviewSuccessMsg(false);
    }, 4000);
  };

  // Multi angles mock images selector
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);

  return (
    <div id="product-detail-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div 
        id="product-detail-modal" 
        className="bg-neutral-900 border border-neutral-800 rounded-3xl w-full max-w-5xl overflow-hidden relative shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Floating Close Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition"
        >
          <X size={18} />
        </button>

        {/* LEFT COLUMN: Physical Case Preview and Interactive Gallery */}
        <div className="w-full md:w-1/2 bg-neutral-950 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-neutral-850">
          
          <div className="flex justify-between items-center my-2 select-none">
            <span className="text-xs uppercase tracking-widest text-violet-400 font-mono flex items-center gap-1">
              <Sparkles size={12} className="text-violet-400 animate-pulse" /> Live Customizer Glow
            </span>
            <div className="flex items-center gap-2">
              <button
                id="share-case-btn"
                onClick={() => alert(`Customizer link copied to clipboard! Share your custom ${activeModel.name} ${design.name} design.`)}
                className="p-2 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white transition border border-neutral-800"
                title="Share Design"
              >
                <Share2 size={14} />
              </button>
              <button
                id="wishlist-case-btn"
                onClick={() => onAddToWishlist(design, selectedColor, activeBrand, activeModel)}
                className={`p-2 rounded-lg border transition ${
                  isWishlisted
                    ? 'bg-rose-950/20 border-rose-800 text-rose-500'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                }`}
                title="Save Design"
              >
                <Heart size={14} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>
          </div>

          {/* Core Case Showroom Canvas */}
          <div className="flex-1 flex flex-col justify-center items-center py-8">
            <div className="relative transform hover:scale-105 duration-300">
              <VirtualCasePreview 
                brand={activeBrand} 
                design={design} 
                selectedColor={selectedColor} 
              />
            </div>

            {/* Simulated Case Perspectives Carousel Buttons */}
            <div className="flex gap-2 mt-6">
              {[
                { name: 'Rear Protective Plate', label: 'Primary View' },
                { name: 'Ergonomic Front Border', label: 'Front Rim' },
                { name: 'Side Port Integrations', label: 'Detail Profile' },
              ].map((angle, aidx) => (
                <button
                  id={`angle-btn-${aidx}`}
                  key={aidx}
                  onClick={() => setActiveAngleIndex(aidx)}
                  className={`px-3 py-1 text-[10px] uppercase font-mono rounded-lg border transition-all ${
                    activeAngleIndex === aidx
                      ? 'bg-neutral-800 border-violet-500 text-white font-medium'
                      : 'bg-neutral-900 text-neutral-450 border-neutral-850 hover:border-neutral-700'
                  }`}
                >
                  {angle.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Informational Bottom Banner */}
          <div className="pt-4 border-t border-neutral-850/60 grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-neutral-455">
            <div>
              <span className="block text-white font-semibold flex items-center justify-center gap-0.5"><ShieldCheck size={11} className="text-emerald-500" /> Cert. Fit</span>
              <span>Each specific model</span>
            </div>
            <div>
              <span className="block text-white font-semibold flex items-center justify-center gap-0.5"><Cpu size={11} className="text-emerald-500" /> MagSafe</span>
              <span>100% Qi Guarded</span>
            </div>
            <div>
              <span className="block text-white font-semibold flex items-center justify-center gap-0.5"><Truck size={11} className="text-emerald-500" /> Express</span>
              <span>48h Free Dispatch</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Options selection, specifications & Reviews */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto max-h-[85vh] md:max-h-[90vh] flex flex-col justify-between">
          
          {/* Section 1: Name and price header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 text-[9px] font-mono tracking-widest text-violet-400 bg-violet-900/30 border border-violet-800/40 rounded">
                {design.protectionLevel} PROTECTION
              </span>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                CaseCraft Design #{design.id.slice(0,4)}
              </span>
            </div>
            <h1 className="text-2xl font-sans font-medium text-white tracking-tight leading-tight">
              {design.name}
            </h1>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-2xl font-mono text-white font-bold">${design.price.toFixed(2)}</span>
              <div className="flex items-center gap-1 text-sm text-yellow-400">
                <Star size={14} className="fill-current" />
                <span className="font-mono text-white font-medium">{design.rating.toFixed(2)}</span>
                <span className="text-neutral-500 text-xs font-mono ml-1">({reviewsList.length} feedback)</span>
              </div>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed mt-3">
              {design.description}
            </p>
          </div>

          {/* Section 2: Model & Brand fine tuning */}
          <div className="mb-6 bg-neutral-950 p-4 rounded-2xl border border-neutral-850">
            <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-mono mb-3">
              1. Device Alignment Check
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono text-neutral-500 block mb-1">Brand</label>
                <select
                  id="modal-brand-selector"
                  value={activeBrand.id}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                >
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-neutral-500 block mb-1">Specific Model</label>
                <select
                  id="modal-model-selector"
                  value={activeModel.id}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-violet-600"
                >
                  {compatibleModels.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="text-[10px] text-neutral-450 mt-2.5 font-mono leading-tight">
              ✓ Shell dimensions and cutouts are custom tailored to match the <span className="text-white">{activeModel.name}</span>.
            </p>
          </div>

          {/* Section 3: Color Finish Selector */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
                2. Select Color Option
              </h3>
              <span className="text-xs font-mono text-violet-400 font-medium">{selectedColor.name}</span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {design.colors.map((color) => (
                <button
                  id={`detail-swatch-${color.id}`}
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-xs ${
                    selectedColor.id === color.id
                      ? 'bg-neutral-850 border-white text-white'
                      : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full border border-black/40" style={{ backgroundColor: color.hex }} />
                  <span className="font-sans text-[11px]">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Specifications Specifications Tabs */}
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-mono mb-2">
              Specifications & Materials
            </h3>
            <div className="bg-neutral-950/60 p-4 rounded-xl border border-neutral-855 text-xs text-neutral-401 flex flex-col gap-2">
              <div className="flex justify-between border-b border-neutral-850 pb-1.5">
                <span className="text-neutral-500 font-mono">Build Materials</span>
                <span className="text-neutral-200 text-end font-sans">{design.materials.join(', ')}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-850 pb-1.5">
                <span className="text-neutral-500 font-mono">Shock Absorption</span>
                <span className="text-neutral-200 font-sans">Multi-layer defense with corner pockets</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-mono">Charge Compatibility</span>
                <span className="text-neutral-200 font-sans">Optimized for wireless & magnetic links</span>
              </div>
            </div>
          </div>

          {/* Section 5: Quantity & Add to Cart Action */}
          <div className="mb-8 p-4 bg-violet-950/15 border border-violet-800/25 rounded-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-xs text-violet-300 font-mono block">Selected System</span>
                <span className="text-xs font-semibold text-white">{activeModel.name} · {selectedColor.name}</span>
              </div>
              
              <div className="flex items-center gap-3 bg-neutral-950 rounded-xl border border-neutral-800 p-1.5">
                <button
                  id="qty-minus-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 rounded-lg hover:bg-neutral-900 text-neutral-450 hover:text-white transition"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-mono text-white px-2 font-medium">{quantity}</span>
                <button
                  id="qty-plus-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 rounded-lg hover:bg-neutral-900 text-neutral-450 hover:text-white transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                id="modal-add-to-cart-btn"
                onClick={() => onAddToCart(design, selectedColor, activeBrand, activeModel, quantity)}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white font-sans font-medium py-3 px-4 rounded-xl shadow-lg transition duration-200 text-xs active:scale-97 flex items-center justify-center gap-2"
              >
                Add To Cart · ${(design.price * quantity).toFixed(2)}
              </button>
              <button
                id="modal-direct-buy-btn"
                onClick={() => {
                  onAddToCart(design, selectedColor, activeBrand, activeModel, quantity);
                  // Dynamic prompt to trigger checkout
                  alert(`Added ${quantity}x ${design.name} for ${activeModel.name} to your session. Proceeding straight to Checkout!`);
                }}
                className="w-full bg-white hover:bg-neutral-100 text-neutral-900 font-sans font-semibold py-3 px-4 rounded-xl shadow-lg transition duration-200 text-xs active:scale-97 text-center"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Section 6: User Reviews Sub-dashboard (Fully Functional) */}
          <div className="border-t border-neutral-850 pt-6">
            <h3 className="text-xs uppercase tracking-widest text-neutral-300 font-mono mb-4 flex items-center gap-2">
              <MessageSquare size={16} className="text-violet-405" /> Customer Feedback & Reviews
            </h3>

            {/* Submit a simple Review Form inline */}
            <form onSubmit={handleSubmitReview} className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 mb-6">
              <h4 className="text-xs font-semibold text-white mb-3">Add Your Experience</h4>
              
              {commentError && (
                <p className="text-[10px] text-red-400 mb-2 font-mono">✗ {commentError}</p>
              )}
              {reviewSuccessMsg && (
                <div className="p-2 mb-3 bg-emerald-900/20 text-emerald-400 text-[10px] font-mono border border-emerald-800/40 rounded flex items-center gap-1 animate-fade-in">
                  <CheckCircle size={12} />
                  <span>Review cataloged successfully! It will reflect below instantly.</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[9px] font-mono text-neutral-500 block mb-1">Screen name</label>
                  <input
                    id="new-rev-author"
                    type="text"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="e.g., Jane Cooper"
                    className="w-full bg-neutral-900 text-neutral-200 text-xs px-3 py-2 rounded border border-neutral-800 focus:outline-none focus:border-violet-605"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-mono text-neutral-500 block mb-1">Overall Rating</label>
                  <select
                    id="new-rev-rating"
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full bg-neutral-900 text-neutral-250 text-xs px-3 py-2 rounded border border-neutral-800 focus:outline-none focus:border-violet-605"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                    <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                    <option value="3">⭐⭐⭐ 3 Stars</option>
                    <option value="2">⭐⭐ 2 Stars</option>
                    <option value="1">⭐ 1 Star</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="text-[9px] font-mono text-neutral-500 block mb-1">Written Feedback</label>
                <textarea
                  id="new-rev-comment"
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="How does the case feel? Does it fit nicely?"
                  rows={2}
                  className="w-full bg-neutral-900 text-neutral-200 text-xs p-3 rounded border border-neutral-800 focus:outline-none focus:border-violet-605 resize-none"
                />
              </div>

              <button
                id="submit-review-btn"
                type="submit"
                className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-medium text-[10px] rounded transition-colors block ml-auto font-mono"
              >
                Post Review
              </button>
            </form>

            {/* Render reviewsList live */}
            <div className="flex flex-col gap-4">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="p-4 bg-neutral-950/50 rounded-xl border border-neutral-890 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-xs text-white">{rev.author}</span>
                        {rev.verified && (
                          <span className="text-[8px] bg-emerald-950 text-emerald-400 font-mono border border-emerald-800/40 rounded px-1.5">
                            Verified Craft Owner
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[9px] font-mono text-neutral-500">
                        <span>Configured for: {rev.model}</span>
                        <span>•</span>
                        <span>{rev.date}</span>
                      </div>
                    </div>

                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star 
                          key={idx} 
                          size={11} 
                          className={idx < rev.rating ? 'fill-current' : 'text-neutral-700'} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-neutral-400 text-xs mt-2.5 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="mt-3 pt-3 border-t border-neutral-900 flex items-center justify-between text-[10px] font-mono text-neutral-550">
                    <span>Helpful?</span>
                    <button
                      id={`like-review-${rev.id}`}
                      onClick={() => toggleLikeReview(rev.id)}
                      className={`flex items-center gap-1 transition ${likedReviews[rev.id] ? 'text-violet-400 font-medium' : 'hover:text-white'}`}
                    >
                      <ThumbsUp size={10} />
                      <span>{likedReviews[rev.id] ? 'Loved (1)' : 'Helpful (0)'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
