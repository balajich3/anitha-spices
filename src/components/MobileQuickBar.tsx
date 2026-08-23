import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ShoppingBag, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spicesData';

interface MobileQuickBarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ cartCount, onOpenCart }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hello Anitha Spices! I would like to order fresh spices.`);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating Back-To-Top Arrow Button - Offset from right edge for easy tapping */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-5 sm:bottom-8 sm:right-8 z-40 p-3.5 bg-gradient-to-br from-[#800020] to-[#9B1B1B] text-amber-200 rounded-md shadow-2xl border border-amber-400/60 hover:bg-[#800020] hover:text-white transition-all transform active:scale-95 flex items-center justify-center group"
          aria-label="Scroll to top"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 text-amber-200 group-hover:text-white group-hover:-translate-y-1 transition-transform" />
        </button>
      )}

      {/* Sticky Mobile Quick Order Bar with Well-Spaced Touch Targets */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#FFFDF9]/95 backdrop-blur-md border-t border-amber-900/15 px-3 py-2.5 shadow-2xl flex items-center gap-2">
        
        {/* Scroll to Top Arrow Button */}
        <button
          onClick={scrollToTop}
          className="py-3 px-3 btn-secondary-amber font-extrabold text-xs rounded-md flex items-center justify-center shadow-sm text-amber-900 hover:text-[#800020] shrink-0"
          aria-label="Scroll to top"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4.5 h-4.5 text-amber-900" />
        </button>

        {/* Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="py-3 px-3 btn-secondary-amber font-extrabold text-xs rounded-md flex items-center justify-center gap-1.5 shadow-sm shrink-0"
          aria-label="Call Now"
        >
          <Phone className="w-4 h-4 text-amber-800" />
          <span>Call</span>
        </a>

        {/* Cart Drawer Button */}
        <button
          onClick={onOpenCart}
          className="relative py-3 px-3 btn-crimson-premium font-extrabold text-xs rounded-md flex items-center justify-center gap-1.5 shadow-sm shrink-0"
        >
          <ShoppingBag className="w-4 h-4 text-amber-200" />
          <span>List</span>
          {cartCount > 0 && (
            <span className="bg-amber-400 text-stone-950 font-black px-1.5 py-0.5 rounded-md text-[10px]">
              {cartCount}
            </span>
          )}
        </button>

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="flex-1 py-3 px-3 btn-whatsapp-premium text-white font-black text-xs rounded-md shadow-md flex items-center justify-center gap-1.5 min-w-0"
        >
          <MessageCircle className="w-4 h-4 fill-white text-emerald-600 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </button>

      </div>
    </>
  );
};
