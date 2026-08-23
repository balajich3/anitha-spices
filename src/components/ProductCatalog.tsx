import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles, MessageCircle, RefreshCw } from 'lucide-react';
import type { SpiceItem, WeightOption, SpiceCategory } from '../types';
import { SPICES_DATA, BUSINESS_INFO } from '../data/spicesData';
import { SpiceCard } from './SpiceCard';

interface ProductCatalogProps {
  onAddToCart: (spice: SpiceItem, weight: WeightOption) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SpiceCategory>('all');

  const categories: { id: SpiceCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Spices & Masalas', count: SPICES_DATA.length },
    { id: 'pure_ground', label: 'Pure Ground Spices', count: SPICES_DATA.filter(s => s.category === 'pure_ground').length },
    { id: 'chilli_powder', label: 'Chilli Powders', count: SPICES_DATA.filter(s => s.category === 'chilli_powder').length },
    { id: 'blended_masala', label: 'Blended Masalas', count: SPICES_DATA.filter(s => s.category === 'blended_masala').length },
    { id: 'sacred', label: 'Sacred Kumkum', count: SPICES_DATA.filter(s => s.category === 'sacred').length },
  ];

  const filteredSpices = useMemo(() => {
    return SPICES_DATA.filter(spice => {
      const matchesCategory = selectedCategory === 'all' || spice.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        spice.name.toLowerCase().includes(query) ||
        (spice.teluguName && spice.teluguName.toLowerCase().includes(query)) ||
        spice.description.toLowerCase().includes(query) ||
        spice.bestFor.some(b => b.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleCustomOrderWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Anitha Spices! I want to order a custom masala powder (Garam Masala, Fish Spice, Mutton Spice, Coriander/Cumin powder).\n\nPlease let me know prices and options!`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="products" className="py-16 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-amber-100/90 text-amber-950 text-xs font-black border border-amber-300 shadow-sm font-heading">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Official Product List & Prices</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            Freshly Ground <span className="font-display text-[#800020]">Artisanal Spices</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base font-medium">
            Select your preferred package weight (1 kg, 250 g, 100 g) and book directly via WhatsApp or add multiple items to your order list.
          </p>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="bg-amber-50/70 p-4 sm:p-6 rounded-2xl border border-amber-200/80 shadow-md space-y-4">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input Box */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-amber-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search turmeric, chilli, biryani..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white rounded-md text-xs sm:text-sm font-semibold text-stone-900 placeholder-stone-400 border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-stone-400 hover:text-stone-700"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Results Count & Clear Filter */}
            <div className="flex items-center gap-3 text-xs font-extrabold text-stone-700 w-full md:w-auto justify-between md:justify-end font-heading">
              <span>Showing <strong>{filteredSpices.length}</strong> of {SPICES_DATA.length} Spices</span>
              {(selectedCategory !== 'all' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-1 text-[#800020] hover:underline font-black"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar scroll-smooth">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4.5 py-2.5 rounded-md text-xs font-extrabold whitespace-nowrap transition-all border font-heading ${
                  selectedCategory === cat.id
                    ? 'btn-crimson-premium border-amber-400/40 shadow-md scale-[1.03]'
                    : 'bg-white text-stone-800 border-amber-300 hover:bg-amber-100/70 hover:border-amber-400'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredSpices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSpices.map((spice) => (
              <SpiceCard key={spice.id} spice={spice} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-amber-50/40 rounded-2xl border border-dashed border-amber-300 space-y-3">
            <SlidersHorizontal className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="font-display font-extrabold text-xl text-stone-800">No Spices Found</h3>
            <p className="text-xs text-stone-500 font-medium">Try searching for another spice or clear your active filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 btn-crimson-premium text-xs rounded-md shadow-md font-heading font-black"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Custom Order Callout Box */}
        <div className="bg-gradient-to-r from-[#1C0F0A] via-[#800020] to-[#1C0F0A] text-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-amber-300 font-heading">
              Need a Custom Spice Blend or Bulk Order?
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              We Grind Custom Masalas & Accept Wholesale Hotel Orders
            </h3>
            <p className="text-xs sm:text-sm text-amber-100/90 max-w-xl font-medium">
              From Garam Masala and Fish Seasoning to catering bulk packs (5kg+), we custom grind according to your preferred spice levels.
            </p>
          </div>
          <button
            onClick={handleCustomOrderWhatsApp}
            className="px-6 py-4 btn-whatsapp-premium font-black text-xs sm:text-sm rounded-md shadow-xl flex items-center gap-2 shrink-0 font-heading"
          >
            <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
            <span>Request Custom Spice on WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
