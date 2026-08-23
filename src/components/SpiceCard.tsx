import { useState } from 'react';
import { MessageCircle, Plus, Check, Sparkles } from 'lucide-react';
import type { SpiceItem, WeightOption } from '../types';
import { BUSINESS_INFO } from '../data/spicesData';

interface SpiceCardProps {
  spice: SpiceItem;
  onAddToCart: (spice: SpiceItem, weight: WeightOption) => void;
}

export const SpiceCard: React.FC<SpiceCardProps> = ({ spice, onAddToCart }) => {
  const [selectedWeightIndex, setSelectedWeightIndex] = useState(spice.defaultWeightIndex);
  const [isAdded, setIsAdded] = useState(false);

  const selectedWeight = spice.weights[selectedWeightIndex] || spice.weights[0];

  const handleBookOnWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Anitha Spices! I would like to order:\n\n🌶️ *${spice.name}* (${spice.teluguName || ''})\n• Weight: *${selectedWeight.label}*\n• Price: *₹${selectedWeight.price}*\n\nPlease confirm availability and payment details!`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleAddToCart = () => {
    onAddToCart(spice, selectedWeight);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-amber-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
      
      {/* Top Image Section */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-stone-100">
        <img
          src={spice.image}
          alt={spice.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/banner-quality.png';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

        {/* Top Badge */}
        {spice.badge && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-[#800020] to-red-800 text-white text-[11px] font-black px-3.5 py-1 rounded-md shadow-md border border-red-400/40 flex items-center gap-1.5 font-heading">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{spice.badge}</span>
          </div>
        )}

        {/* Category Pill */}
        <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md text-amber-300 text-[10px] uppercase font-black tracking-wider px-2.5 py-1 rounded-md border border-amber-500/30 font-heading">
          {spice.category.replace('_', ' ')}
        </div>

        {/* Price Tag Overlay at Bottom Right */}
        <div className="absolute bottom-3 right-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-md shadow-lg border border-amber-400 flex items-baseline gap-1">
          <span className="text-xs font-bold text-stone-500 font-heading">Price:</span>
          <span className="font-display font-extrabold text-xl text-[#800020]">₹{selectedWeight.price}</span>
        </div>
      </div>

      {/* Middle Content Section */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between text-center sm:text-left">
        
        <div className="flex flex-col items-center sm:items-start space-y-3">
          {/* Title & Telugu Name matching Playfair Display reference font */}
          <div className="space-y-1 w-full">
            <h3 className="font-display font-extrabold text-2xl text-stone-900 group-hover:text-[#800020] transition-colors leading-tight">
              {spice.name}
            </h3>
            {spice.teluguName && (
              <p className="text-xs font-bold text-amber-900 font-serif-luxury">
                {spice.teluguName}
              </p>
            )}
          </div>

          {/* Package Weight Selection Pills */}
          <div className="space-y-2 w-full flex flex-col items-center sm:items-start pt-1">
            <label className="text-[11px] font-extrabold text-stone-500 uppercase tracking-wider block font-heading">
              Package Weight:
            </label>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {spice.weights.map((wt, idx) => (
                <button
                  key={wt.label}
                  onClick={() => setSelectedWeightIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-extrabold transition-all border font-heading ${
                    selectedWeightIndex === idx
                      ? 'bg-gradient-to-r from-amber-700 via-[#800020] to-red-800 text-white border-amber-400 shadow-md scale-[1.03]'
                      : 'bg-amber-50/80 text-stone-800 border-amber-200 hover:bg-amber-100 hover:border-amber-400'
                  }`}
                >
                  {wt.label} <span className={selectedWeightIndex === idx ? 'text-amber-300' : 'text-stone-500'}>- ₹{wt.price}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA Action Buttons */}
        <div className="pt-4 border-t border-amber-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
          
          {/* Direct WhatsApp Book Button */}
          <button
            onClick={handleBookOnWhatsApp}
            className="w-full py-3 px-3 btn-whatsapp-premium rounded-md font-black text-xs shadow-md flex items-center justify-center gap-1.5 font-heading"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
            <span>Book on WhatsApp</span>
          </button>

          {/* Add to Cart / Order List */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 px-3 rounded-md font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 border font-heading ${
              isAdded
                ? 'bg-amber-900 text-white border-amber-950 shadow-md'
                : 'btn-secondary-amber'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Added to List</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-amber-800" />
                <span>Add to Order List</span>
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
};
