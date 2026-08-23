import React, { useState } from 'react';
import { ShoppingBag, Phone, Menu, X, MessageCircle, Sparkles, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spicesData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hello Anitha Spices! I would like to inquire about ordering your authentic spices.`);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#6B1515] via-[#800020] to-[#6B1515] text-amber-100 text-xs sm:text-sm py-2 px-4 text-center font-medium shadow-md flex items-center justify-center gap-2 flex-wrap font-sans">
        <span className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-md text-xs border border-amber-400/30 font-bold whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" /> FSSAI Lic: {BUSINESS_INFO.fssaiNo}
        </span>
        <span className="tracking-wide">100% Pure, Natural & Authentic Spices from Anakapalle</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline text-amber-300 font-extrabold">Free Delivery Inquiry on Bulk Orders!</span>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-amber-900/10 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Logo & Brand Name */}
            <a href="#" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-amber-600 shadow-md group-hover:scale-105 transition-transform">
                <img 
                  src="/assets/logo-badge.png" 
                  alt="Anitha Spices Logo" 
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-brand font-black text-2xl sm:text-3xl tracking-tight text-[#800020] group-hover:text-[#9B1B1B] transition-colors whitespace-nowrap">
                    ANITHA SPICES
                  </span>
                  <Award className="w-4 h-4 text-amber-600 hidden sm:block shrink-0" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-900/80 -mt-1 font-serif-luxury whitespace-nowrap">
                  Pure • Natural • Authentic
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links - Strictly Single Line (whitespace-nowrap) */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-7 font-display shrink-0">
              <a href="#hero" className="nav-link-pro whitespace-nowrap">Home</a>
              <a href="#products" className="nav-link-pro whitespace-nowrap">Spices List</a>
              <a href="#about" className="nav-link-pro whitespace-nowrap">About Us</a>
              <a href="#certifications" className="nav-link-pro whitespace-nowrap">Quality & FSSAI</a>
              <a href="#contact" className="nav-link-pro whitespace-nowrap">Contact</a>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* Call button */}
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="hidden lg:flex items-center gap-2 px-3.5 py-2 text-xs font-extrabold text-amber-950 btn-secondary-amber rounded-md whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-amber-800" />
                <span>{BUSINESS_INFO.formattedPhone}</span>
              </a>

              {/* WhatsApp Quick Order */}
              <button
                onClick={handleWhatsAppClick}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-xs font-black btn-whatsapp-premium rounded-md shadow-md whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>WhatsApp Us</span>
              </button>

              {/* Cart Drawer Toggle Button */}
              <button
                onClick={onOpenCart}
                className="relative p-2.5 bg-amber-500/10 hover:bg-amber-500/20 text-[#800020] rounded-md border border-amber-600/30 transition-all flex items-center gap-2 group shadow-sm shrink-0"
                aria-label="View Order List"
              >
                <ShoppingBag className="w-5 h-5 text-[#800020] group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline text-xs font-extrabold text-stone-800 font-display whitespace-nowrap">Order List</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#800020] text-amber-100 text-[11px] font-black rounded-md flex items-center justify-center shadow-md animate-bounce border border-amber-400/40">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-stone-700 hover:text-[#9B1B1B] rounded-md focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#FFFDF9] border-b border-amber-900/10 px-4 pt-3 pb-6 space-y-3 shadow-lg animate-fadeIn text-center">
            <a
              href="#hero"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-lg font-bold text-stone-900 hover:text-[#800020] font-display border-b border-amber-100 whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="#products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-lg font-bold text-stone-900 hover:text-[#800020] font-display border-b border-amber-100 whitespace-nowrap"
            >
              Spices & Masalas
            </a>
            <a
              href="#about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-lg font-bold text-stone-900 hover:text-[#800020] font-display border-b border-amber-100 whitespace-nowrap"
            >
              About Anitha Spices
            </a>
            <a
              href="#certifications"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-lg font-bold text-stone-900 hover:text-[#800020] font-display border-b border-amber-100 whitespace-nowrap"
            >
              FSSAI & Certifications
            </a>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-lg font-bold text-stone-900 hover:text-[#800020] font-display whitespace-nowrap"
            >
              Contact Us
            </a>

            <div className="pt-3 border-t border-amber-200/60 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleWhatsAppClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-black btn-whatsapp-premium rounded-md whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat & Order on WhatsApp</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-extrabold btn-secondary-amber rounded-md whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-amber-800" />
                <span>Call {BUSINESS_INFO.formattedPhone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
