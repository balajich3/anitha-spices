import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { CartItem } from '../types';
import { BUSINESS_INFO } from '../data/spicesData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const totalAmount = items.reduce((sum, item) => sum + item.selectedWeight.price * item.quantity, 0);

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;

    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    let messageLines = `Hello *Anitha Spices*! 👋\nI would like to place an order for the following items:\n\n`;

    items.forEach((item, index) => {
      const itemTotal = item.selectedWeight.price * item.quantity;
      messageLines += `${index + 1}. *${item.spice.name}*\n   • Weight: ${item.selectedWeight.label}\n   • Quantity: ${item.quantity}\n   • Price: ₹${itemTotal}\n\n`;
    });

    messageLines += `💰 *Grand Total Estimate:* ₹${totalAmount}\n📍 *Delivery Address Inquiry:*\nPlease confirm stock availability and shipping procedure!`;

    const encodedText = encodeURIComponent(messageLines);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF9] shadow-2xl flex flex-col justify-between border-l border-amber-900/20">
          
          {/* Header with generous right padding */}
          <div className="p-5 sm:p-6 bg-gradient-to-r from-[#800020] via-[#9B1B1B] to-red-950 text-white flex items-center justify-between shadow-md px-6 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/20 rounded-md border border-amber-400/40 shrink-0">
                <ShoppingBag className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-xl text-white tracking-wide">Your Order List</h2>
                <p className="text-amber-200/80 text-xs font-semibold">{items.length} item(s) selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-amber-200 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label="Close Order List"
              title="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-20 h-20 rounded-md bg-amber-100/70 border border-amber-300 flex items-center justify-center text-amber-700">
                  <ShoppingBag className="w-10 h-10 text-amber-800" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-lg text-stone-800">Your Order List is Empty</h3>
                  <p className="text-xs text-stone-500 max-w-xs font-medium">
                    Browse our collection of turmeric, chilli powders, and masalas to add items.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-3 btn-crimson-premium text-xs font-black rounded-md shadow-md font-heading"
                >
                  Start Adding Spices
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.cartId}
                  className="bg-white p-4 rounded-md border border-amber-200/80 shadow-sm flex items-center gap-4 justify-between"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.spice.image}
                    alt={item.spice.name}
                    className="w-16 h-16 rounded-md object-cover border border-stone-200 shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-extrabold text-base text-stone-900 truncate">
                      {item.spice.name}
                    </h4>
                    <p className="text-[11px] font-bold text-amber-900 font-heading">
                      Pack: <span className="text-stone-700">{item.selectedWeight.label}</span>
                    </p>
                    <p className="text-xs font-extrabold text-[#800020] mt-0.5 font-heading">
                      ₹{item.selectedWeight.price * item.quantity}{' '}
                      <span className="text-[10px] font-normal text-stone-500">
                        (₹{item.selectedWeight.price} each)
                      </span>
                    </p>
                  </div>

                  {/* Quantity Controls & Remove */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => onRemoveItem(item.cartId)}
                      className="text-stone-400 hover:text-red-600 transition-colors p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-amber-300 rounded-md overflow-hidden bg-amber-50/70">
                      <button
                        onClick={() => onUpdateQuantity(item.cartId, -1)}
                        className="px-2 py-1 text-stone-700 hover:bg-amber-200 transition-colors font-bold"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-black text-stone-900 font-heading">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        className="px-2 py-1 text-stone-700 hover:bg-amber-200 transition-colors font-bold"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & WhatsApp Order Button with Generous Side & Bottom Padding */}
          {items.length > 0 && (
            <div className="px-6 py-5 pb-20 sm:pb-6 bg-white border-t border-amber-900/10 space-y-4 shadow-inner">
              
              <div className="space-y-2 text-xs font-bold text-stone-700 font-heading">
                <div className="flex items-center justify-between">
                  <span>Subtotal ({items.length} items):</span>
                  <span className="text-stone-900 font-extrabold pr-1">₹{totalAmount}</span>
                </div>
                <div className="flex items-center justify-between text-emerald-700">
                  <span>Direct Delivery Inquiries:</span>
                  <span className="font-bold pr-1">Available</span>
                </div>
                <div className="flex items-center justify-between border-t border-stone-200 pt-2 text-base font-black text-stone-900">
                  <span>Grand Total:</span>
                  <span className="text-[#800020] text-xl font-display pr-1">₹{totalAmount}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 font-heading">
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full py-4 btn-whatsapp-premium font-black text-sm rounded-md shadow-xl flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  <span>Send Order via WhatsApp (₹{totalAmount})</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                  <button
                    onClick={onClearCart}
                    className="hover:text-red-600 hover:underline font-bold"
                  >
                    Clear Order List
                  </button>
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> WhatsApp Auto-Format
                  </span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
