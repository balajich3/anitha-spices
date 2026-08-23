import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spicesData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#FFFDF9] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Grid: Story & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Poster Cards Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative glass-card p-3 rounded-2xl shadow-2xl border border-amber-400/40">
              <img
                src="/assets/banner-quality.png"
                alt="Quality You Trust Flavour You Love Poster"
                className="w-full h-auto rounded-xl object-cover shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80";
                }}
              />

              {/* Floating Quote Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-6 w-11/12 sm:max-w-xs glass-card-dark p-4 rounded-xl shadow-2xl border border-amber-500/30 text-center sm:text-left">
                <p className="font-display italic text-amber-200 text-xs sm:text-sm">
                  "Quality you trust, flavour you love..."
                </p>
                <p className="text-[11px] font-bold text-amber-400 mt-1 font-heading">
                  — Yelledi Anitha (Proprietor)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Reference Typography & Story */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Sub-badge matching reference */}
            <span className="text-xs font-black uppercase tracking-widest text-amber-700 font-heading">
              ABOUT US
            </span>

            {/* Main Editorial Headline matching reference image */}
            <h2 className="font-display text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#800020] leading-tight tracking-tight">
              Crafting Authentic Flavours with Tradition
            </h2>

            {/* Paragraph matching reference copy styling */}
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
              At <strong>Anitha Spices</strong>, we believe every meal deserves the richness of authentic Indian spices. Our products are carefully selected, hygienically processed, and packed to preserve freshness, aroma, and quality. We are committed to bringing pure flavours from our home to yours.
            </p>

            {/* Clean Checkmark List matching reference image */}
            <div className="space-y-3 pt-2 text-stone-800 font-extrabold text-sm sm:text-base text-left w-full max-w-xl">
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-700 font-black text-lg">✓</span>
                <span>Premium Ingredients</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-700 font-black text-lg">✓</span>
                <span>Hygienically Processed</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-700 font-black text-lg">✓</span>
                <span>FSSAI Licensed & Certified</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-700 font-black text-lg">✓</span>
                <span>Made with Care in Anakapalle</span>
              </div>
            </div>

            {/* Direct Contact Button matching reference button shape */}
            <div className="pt-4 flex justify-center lg:justify-start w-full">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-8 py-3.5 btn-crimson-premium text-sm rounded-md shadow-lg flex items-center justify-center gap-2 font-extrabold"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Call Proprietor: {BUSINESS_INFO.formattedPhone}</span>
              </a>
            </div>

          </div>

        </div>

        {/* Poster Showcase Banner */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-amber-200 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center md:text-left">
          <div className="md:col-span-5 relative">
            <img
              src="/assets/poster-tagline.png"
              alt="Anitha Spices Poster"
              className="w-full h-auto rounded-xl object-cover shadow-lg border border-amber-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1599909631560-6644d6db8530?auto=format&fit=crop&w=800&q=80";
              }}
            />
          </div>
          <div className="md:col-span-7 space-y-4 flex flex-col items-center md:items-start">
            <span className="text-xs font-black uppercase tracking-widest text-amber-700 font-heading">
              Why Choice Matters
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#800020]">
              The Difference is in the Purity & Grinding Method
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-xl font-medium">
              Commercial spice grinding creates excessive friction heat, which burns away volatile oils and subtle aromatic notes. At Anitha Spices, we utilize controlled low-temperature milling, preserving the rich curcumin in turmeric and capsaicin in Guntur chillies.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2">
              <div>
                <span className="block font-display font-extrabold text-3xl text-[#800020]">100%</span>
                <span className="text-xs text-stone-500 font-bold">Natural Ingredients</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-stone-200" />
              <div>
                <span className="block font-display font-extrabold text-3xl text-amber-700">FSSAI</span>
                <span className="text-xs text-stone-500 font-bold">Licensed & Tested</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-stone-200" />
              <div>
                <span className="block font-display font-extrabold text-3xl text-emerald-700">AP FPS</span>
                <span className="text-xs text-stone-500 font-bold">Govt Scheme Backed</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
