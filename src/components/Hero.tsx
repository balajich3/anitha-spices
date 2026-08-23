import React from 'react';
import { MessageCircle, ShoppingBag, ShieldCheck, Flame, Sparkles, CheckCircle2, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spicesData';

interface HeroProps {
  onExploreProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts }) => {
  const handleDirectWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello Anitha Spices! I want to place an order for fresh authentic spices.\n\nPlease share your current availability & price list.`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF6E9] to-[#FFFDF9] pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-amber-900/10">
      
      {/* Decorative Warm Spice Radial Gradients */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-gradient-to-r from-amber-500/20 via-red-500/15 to-amber-500/20 border border-amber-500/40 text-amber-950 text-xs sm:text-sm font-extrabold shadow-sm font-heading">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>Authentic Homemade Taste from Anakapalle, AP</span>
            </div>

            {/* Main Editorial Headline matching reference typography */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight tracking-tight">
              Pure. Natural.{' '}
              <span className="font-display bg-gradient-to-r from-[#800020] via-amber-800 to-[#9B1B1B] bg-clip-text text-transparent block sm:inline">
                Authentic Indian
              </span>{' '}
              Spices & Masalas.
            </h1>

            {/* Subheadline */}
            <p className="text-stone-700 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
              Freshly ground <strong className="text-[#800020] font-extrabold">Turmeric, Guntur Red Chilli Powders, Special Chicken & Biryani Masalas</strong> crafted with traditional perfection. No added colors, zero preservatives.
            </p>

            {/* Key Quality Bullets */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs sm:text-sm font-extrabold text-stone-800">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Pure & Hygienic</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>FSSAI Lic. #{BUSINESS_INFO.fssaiNo}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>PMFME APFPS Supported</span>
              </div>
            </div>

            {/* Square CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              
              {/* WhatsApp Direct Order */}
              <button
                onClick={handleDirectWhatsAppOrder}
                className="w-full sm:w-auto px-8 py-4 text-white font-black text-base rounded-md btn-whatsapp-premium flex items-center justify-center gap-3 animate-pulse-whatsapp group"
              >
                <MessageCircle className="w-6 h-6 fill-white text-emerald-600 group-hover:scale-110 transition-transform" />
                <span>Order via WhatsApp Now</span>
              </button>

              {/* Browse Catalog */}
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto px-8 py-4 font-black text-base rounded-md btn-gold-premium flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>View Products & Prices</span>
              </button>
            </div>

            {/* Proprietor & Address ribbon */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-bold text-stone-700 border-t border-amber-900/10 w-full">
              <div>
                <span className="text-amber-900 font-extrabold">Proprietor:</span> {BUSINESS_INFO.proprietor}
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                <span>{BUSINESS_INFO.shortAddress}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Poster & Badge Card Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-amber-400/20 rounded-2xl blur-2xl transform rotate-3" />

            {/* Main Poster Showcase Frame */}
            <div className="relative glass-card p-3 rounded-2xl shadow-2xl border border-amber-500/30 overflow-hidden group">
              <img
                src="/assets/banner-main.png"
                alt="Anitha Spices Official Poster"
                className="w-full h-auto rounded-xl object-cover transform group-hover:scale-[1.02] transition-transform duration-500 shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80";
                }}
              />

              {/* Overlay Badge - Floating Bottom Left */}
              <div className="absolute bottom-6 left-6 right-6 glass-card-dark p-4 rounded-xl shadow-xl border border-amber-500/30 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-amber-100 font-extrabold text-xs sm:text-sm font-heading">FSSAI Certified Spices</p>
                      <p className="text-amber-300/90 text-[11px] font-bold">Lic. #{BUSINESS_INFO.fssaiNo}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-[11px] font-extrabold rounded-md border border-amber-500/40 font-heading">
                    100% Pure
                  </span>
                </div>
              </div>
            </div>

            {/* Top Right Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-[#800020] to-red-800 text-white px-4 py-2.5 rounded-md shadow-xl border border-red-400/40 text-xs font-black flex items-center gap-2 animate-float font-heading">
              <Flame className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Direct From Kitchen</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
