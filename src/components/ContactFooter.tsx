import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Award,
  Building2,
  ExternalLink,
} from 'lucide-react';

import { BUSINESS_INFO } from '../data/spicesData';

export const ContactFooter: React.FC = () => {

  // =========================================================
  // GOOGLE MAPS - MADHAV RAO GARI ILLU
  // Opens the exact Google Maps PLACE PAGE
  // =========================================================
  const handleMapDirections = () => {
    const mapUrl =
      'https://www.google.com/maps/place/Madhav+Rao+gari+illu/@17.5875269,82.9068743,19z/data=!3m1!4b1!4m6!3m5!1s0x3a3975003ad0afbf:0xc3435aa056a51a40!8m2!3d17.5875256!4d82.907518!16s%2Fg%2F11w9twr3zr?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D';

    window.open(mapUrl, '_blank', 'noopener,noreferrer');
  };

  // =========================================================
  // WHATSAPP CONTACT
  // =========================================================
  const handleWhatsAppContact = () => {
    const text = encodeURIComponent(
      'Hello Anitha Spices! I am reaching out from your website for product inquiries.'
    );

    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <footer
      id="contact"
      className="bg-[#1C0F0A] text-amber-100/90 pt-16 pb-24 lg:pb-12 border-t-4 border-amber-600 relative overflow-hidden"
    >

      {/* =====================================================
          GLOW EFFECTS
      ====================================================== */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">

        {/* ===================================================
            TOP GRID
        ==================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">


          {/* =================================================
              COLUMN 1 — BRAND & BIO
          ================================================== */}
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">

            {/* BRAND */}
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">

              <img
                src="/assets/logo-badge.png"
                alt="Anitha Spices"
                className="w-14 h-14 rounded-md object-cover border-2 border-amber-500 shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />

              <div>

                <h3 className="font-display font-extrabold text-2xl text-white tracking-wide">
                  ANITHA SPICES
                </h3>

                <p className="text-[11px] uppercase tracking-widest text-amber-400 font-bold font-serif-luxury">
                  Pure • Natural • Authentic
                </p>

              </div>

            </div>


            {/* DESCRIPTION */}
            <p className="text-xs text-amber-200/70 leading-relaxed max-w-sm font-medium">
              Manufacturers & supplier of 100% pure turmeric, chilli powders,
              chicken, biryani, and sambar masalas. Proudly serving households
              and caterers across Andhra Pradesh.
            </p>


            {/* FSSAI BADGE */}
            <div className="inline-flex items-center justify-center gap-2 p-2.5 rounded-md bg-amber-950/80 border border-amber-500/30 text-xs font-bold text-amber-300 font-heading">

              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />

              <span>
                FSSAI Lic No. {BUSINESS_INFO.fssaiNo}
              </span>

            </div>

          </div>


          {/* =================================================
              COLUMN 2 — QUICK LINKS
          ================================================== */}
          <div className="lg:col-span-3 space-y-3 text-center lg:text-left">

            <h4 className="font-display font-extrabold text-white text-xl">
              Quick Links
            </h4>


            <ul className="space-y-2 text-xs font-bold text-amber-200/80 flex flex-col items-center lg:items-start font-heading">

              <li>
                <a
                  href="#hero"
                  className="hover:text-amber-400 transition-colors"
                >
                  Home & Banner
                </a>
              </li>


              <li>
                <a
                  href="#products"
                  className="hover:text-amber-400 transition-colors"
                >
                  Complete Spices & Pricing
                </a>
              </li>


              <li>
                <a
                  href="#about"
                  className="hover:text-amber-400 transition-colors"
                >
                  Our Story & Grinding Process
                </a>
              </li>


              <li>
                <a
                  href="#certifications"
                  className="hover:text-amber-400 transition-colors"
                >
                  FSSAI & Government Licenses
                </a>
              </li>

            </ul>

          </div>


          {/* =================================================
              COLUMN 3 — CONTACT & LOCATION
          ================================================== */}
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">

            <h4 className="font-display font-extrabold text-white text-xl">
              Contact & Location
            </h4>


            <div className="space-y-4 text-xs w-full">


              {/* =============================================
                  ADDRESS
              ============================================== */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 text-center sm:text-left justify-center lg:justify-start">

                {/* ICON */}
                <div className="p-2.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">

                  <MapPin className="w-5 h-5" />

                </div>


                {/* ADDRESS CONTENT */}
                <div>

                  <p className="font-display font-bold text-white text-sm">
                    Factory & Office Address:
                  </p>


                  <p className="text-amber-200/80 leading-relaxed max-w-xs sm:max-w-none font-medium">
                    {BUSINESS_INFO.address}
                  </p>


                  {/* =========================================
                      GOOGLE MAPS PLACE BUTTON
                  ========================================== */}
                  <button
                    onClick={handleMapDirections}
                    type="button"
                    className="mt-1.5 inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold underline font-heading transition-colors"
                  >

                    <span>
                      View Location on Google Maps
                    </span>

                    <ExternalLink className="w-3 h-3" />

                  </button>

                </div>

              </div>


              {/* =============================================
                  PHONE
              ============================================== */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 text-center sm:text-left justify-center lg:justify-start">

                {/* ICON */}
                <div className="p-2.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">

                  <Phone className="w-5 h-5" />

                </div>


                {/* PHONE CONTENT */}
                <div>

                  <p className="font-display font-bold text-white text-sm">
                    Proprietor Contact:
                  </p>


                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="font-black text-amber-300 text-sm hover:underline font-heading"
                  >
                    {BUSINESS_INFO.formattedPhone} ({BUSINESS_INFO.proprietor})
                  </a>

                </div>

              </div>


              {/* =============================================
                  EMAIL
              ============================================== */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 text-center sm:text-left justify-center lg:justify-start">

                {/* ICON */}
                <div className="p-2.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">

                  <Mail className="w-5 h-5" />

                </div>


                {/* EMAIL CONTENT */}
                <div>

                  <p className="font-display font-bold text-white text-sm">
                    Official Email:
                  </p>


                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="font-bold text-white hover:underline font-heading"
                  >
                    {BUSINESS_INFO.email}
                  </a>

                </div>

              </div>

            </div>


            {/* =================================================
                WHATSAPP BUTTON
            ================================================== */}
            <div className="pt-2 flex justify-center lg:justify-start w-full">

              <button
                onClick={handleWhatsAppContact}
                type="button"
                className="px-6 py-3 btn-whatsapp-premium text-white font-black text-xs rounded-md shadow-md flex items-center gap-2 font-heading"
              >

                <MessageCircle
                  className="w-4 h-4 fill-white text-emerald-600"
                />

                <span>
                  Chat on WhatsApp
                </span>

              </button>

            </div>

          </div>

        </div>


        {/* ===================================================
            ACCREDITATION RIBBON
        ==================================================== */}
        <div className="pt-8 border-t border-amber-900/40 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs text-amber-300/80 font-heading">


          {/* PMFME */}
          <div className="flex items-center justify-center gap-2">

            <Award className="w-4 h-4 text-amber-400 shrink-0" />

            <span>
              PMFME APFPS Govt Scheme Supported
            </span>

          </div>


          {/* UNION BANK */}
          <div className="flex items-center justify-center gap-2">

            <Building2 className="w-4 h-4 text-amber-400 shrink-0" />

            <span>
              Financed by Union Bank of India
            </span>

          </div>


          {/* UDAYAM */}
          <div className="flex items-center justify-center gap-2">

            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />

            <span>
              UDAYAM: {BUSINESS_INFO.udayamNo}
            </span>

          </div>

        </div>


        {/* ===================================================
            COPYRIGHT
        ==================================================== */}
        <div className="pt-4 border-t border-amber-950 text-center text-[11px] text-amber-200/50 flex flex-col sm:flex-row items-center justify-between gap-2 font-heading">

          <p>
            © {new Date().getFullYear()} Anitha Spices. All rights reserved.
          </p>


          <p className="text-amber-400 font-semibold">
            Crafted with Pure & Authentic Indian Ingredients
          </p>

        </div>

      </div>

    </footer>
  );
};