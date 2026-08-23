import { ShieldCheck, Award, Building2, Leaf, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/spicesData';

export const TrustBadges: React.FC = () => {
  return (
    <section id="certifications" className="py-12 bg-gradient-to-r from-amber-900/5 via-red-950/5 to-amber-900/5 border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching reference font */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-1">
          <span className="text-xs font-black uppercase tracking-widest text-amber-700 font-heading block">
            CERTIFIED QUALITY & GOVERNMENT SUPPORT
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900">
            Trusted by Families, Backed by Official Accreditation
          </h2>
        </div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: FSSAI */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all border border-amber-200/80 flex flex-col justify-between items-center sm:items-start text-center sm:text-left group">
            <div className="flex flex-col items-center sm:items-start">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-700 mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7 text-amber-800" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-stone-900">FSSAI Certified</h3>
              <p className="text-xs font-bold text-amber-700 mt-0.5 font-heading">Lic. No: {BUSINESS_INFO.fssaiNo}</p>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed font-medium">
                Tested & compliant with safety standards for pure food processing and hygienic grinding.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-emerald-700 w-full font-heading">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Government Registered</span>
            </div>
          </div>

          {/* Card 2: PMFME APFPS */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all border border-amber-200/80 flex flex-col justify-between items-center sm:items-start text-center sm:text-left group">
            <div className="flex flex-col items-center sm:items-start">
              <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-700 mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7 text-red-800" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-stone-900">PMFME Scheme</h3>
              <p className="text-xs font-bold text-red-700 mt-0.5 font-heading">Supported by APFPS, Govt of AP</p>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed font-medium">
                Recognized and empowered under Pradhan Mantri Formalisation of Micro Food Processing Enterprises.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-emerald-700 w-full font-heading">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>State Scheme Approved</span>
            </div>
          </div>

          {/* Card 3: Union Bank */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all border border-amber-200/80 flex flex-col justify-between items-center sm:items-start text-center sm:text-left group">
            <div className="flex flex-col items-center sm:items-start">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-700 mb-4 group-hover:scale-110 transition-transform">
                <Building2 className="w-7 h-7 text-blue-800" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-stone-900">Financed By</h3>
              <p className="text-xs font-bold text-blue-800 mt-0.5 font-heading">Union Bank of India</p>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed font-medium">
                Narsingabilli Branch. Financed enterprise with standard quality machinery and hygiene practices.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-emerald-700 w-full font-heading">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Institutional Support</span>
            </div>
          </div>

          {/* Card 4: UDAYAM / Pure Guarantee */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all border border-amber-200/80 flex flex-col justify-between items-center sm:items-start text-center sm:text-left group">
            <div className="flex flex-col items-center sm:items-start">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-700 mb-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-7 h-7 text-emerald-800" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-stone-900">100% Pure & Natural</h3>
              <p className="text-xs font-bold text-emerald-800 mt-0.5 font-heading">UDAYAM: {BUSINESS_INFO.udayamNo}</p>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed font-medium">
                Zero artificial color additives, zero synthetic preservatives. 100% natural spices guaranteed.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-bold text-emerald-700 w-full font-heading">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Authentic Homemade Quality</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
