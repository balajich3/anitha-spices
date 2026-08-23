import { useState } from 'react';
import type { SpiceItem, WeightOption, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { ProductCatalog } from './components/ProductCatalog';
import { CartDrawer } from './components/CartDrawer';
import { AboutSection } from './components/AboutSection';
import { RecipeTips } from './components/RecipeTips';
import { Testimonials } from './components/Testimonials';
import { ContactFooter } from './components/ContactFooter';
import { MobileQuickBar } from './components/MobileQuickBar';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (spice: SpiceItem, selectedWeight: WeightOption) => {
    const cartId = `${spice.id}-${selectedWeight.label}`;
    
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.cartId === cartId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            cartId,
            spice,
            selectedWeight,
            quantity: 1,
          }
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleExploreProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2C1810] flex flex-col font-sans selection:bg-[#E63946] selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onExploreProducts={handleExploreProducts} />

        {/* Certifications & Government Badges Bar */}
        <TrustBadges />

        {/* Interactive Spice Catalog with Filters & Search */}
        <ProductCatalog onAddToCart={handleAddToCart} />

        {/* Story & Grinding Standards */}
        <AboutSection />

        {/* Recipe Tips & Cooking Secrets */}
        <RecipeTips />

        {/* Customer Reviews & Testimonials */}
        <Testimonials />
      </main>

      {/* Footer & Location Map Link */}
      <ContactFooter />

      {/* Sticky Mobile Quick Order Bar */}
      <MobileQuickBar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* WhatsApp Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
