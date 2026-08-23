import { ChefHat, Utensils } from 'lucide-react';

export const RecipeTips: React.FC = () => {
  const tips = [
    {
      title: "Hyderabadi Biryani Secret",
      spice: "Special Biryani Masala",
      tip: "Add 1 tbsp of Anitha Biryani Masala to marinate chicken/mutton with curd, ginger-garlic paste & fried onions 2 hours before cooking.",
      tag: "Biryani Special"
    },
    {
      title: "Andhra Spicy Chicken Fry",
      spice: "Special Chicken Masala & Curry Karam",
      tip: "Saute spices in hot oil with curry leaves first to release essential aromatic oils before adding chicken pieces.",
      tag: "Spicy Classic"
    },
    {
      title: "Golden Immunity Doodh",
      spice: "Pure Turmeric Powder",
      tip: "Mix 1/2 tsp of Anitha Turmeric in warm milk with a pinch of black pepper and honey for natural immunity boost.",
      tag: "Health & Wellness"
    },
    {
      title: "Authentic Tiffin Sambar",
      spice: "Traditional Sambar Powder",
      tip: "Add 1.5 tbsp of Sambar Powder along with tamarind extract when boiling drumsticks and tomatoes for traditional aroma.",
      tag: "South Indian"
    }
  ];

  return (
    <section className="py-16 bg-[#FFFDF9] border-b border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-100/90 text-amber-900 text-xs font-extrabold border border-amber-300 font-heading">
            <ChefHat className="w-3.5 h-3.5 text-amber-700" />
            <span>Chef's Special Tips</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900">
            Culinary Tips for Best Flavor & Aroma
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm font-medium">
            Unlock restaurant-grade flavor in home cooking with authentic Anitha Spices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between items-center sm:items-start text-center sm:text-left group"
            >
              <div className="flex flex-col items-center sm:items-start w-full">
                <div className="flex items-center justify-between gap-2 mb-3 w-full">
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-900 text-[10px] font-extrabold rounded-md uppercase mx-auto sm:mx-0 font-heading">
                    {item.tag}
                  </span>
                  <Utensils className="w-4 h-4 text-stone-400 group-hover:text-amber-600 transition-colors hidden sm:block" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-stone-900 group-hover:text-[#800020] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] font-extrabold text-amber-800 mt-0.5 font-heading">
                  Using: {item.spice}
                </p>
                <p className="text-xs text-stone-600 mt-3 leading-relaxed font-medium">
                  {item.tip}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
