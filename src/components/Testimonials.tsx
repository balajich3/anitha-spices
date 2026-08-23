import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Lakshmi Narayana",
      location: "Anakapalle, AP",
      role: "Home Chef",
      review: "The turmeric powder has an unforgettable natural golden color and deep fragrance! You can immediately tell there are no artificial dyes added. Ordering via WhatsApp was super fast.",
      rating: 5,
      product: "Pure Turmeric Powder"
    },
    {
      name: "Srinivas Rao",
      location: "Visakhapatnam",
      role: "Catering Contractor",
      review: "We order Chicken Masala & Biryani Masala in bulk for weddings. The consistent spice level and authentic stone-ground aroma make our biryani stand out every time.",
      rating: 5,
      product: "Biryani & Chicken Masala"
    },
    {
      name: "Padma V.",
      location: "Munagapaka",
      role: "Regular Customer",
      review: "The Curry Karam Chilli Powder gives such a rich red color without burning your stomach. Also bought Kumkum for pooja, top quality natural pure vermilion!",
      rating: 5,
      product: "Curry Karam & Kumkum"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-[#FFFDF9] to-[#FFF6E9] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-100/90 text-amber-900 text-xs font-extrabold border border-amber-300 font-heading">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
            <span>Customer Love & Reviews</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900">
            Loved by Homes & Caterers
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm font-medium">
            Read what our happy customers say about our authentic spice powders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between items-center sm:items-start text-center sm:text-left relative group"
            >
              <Quote className="w-10 h-10 text-amber-200 absolute top-6 right-6 opacity-60 group-hover:text-amber-300 transition-colors hidden sm:block" />

              <div className="space-y-4 flex flex-col items-center sm:items-start">
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed font-medium">
                  "{rev.review}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between w-full gap-2">
                <div>
                  <h4 className="font-display font-extrabold text-lg text-stone-900">{rev.name}</h4>
                  <p className="text-[11px] text-amber-800 font-semibold font-heading">{rev.role} • {rev.location}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200 font-heading">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified Buyer</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
