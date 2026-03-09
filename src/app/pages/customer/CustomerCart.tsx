import { useState } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router";
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag, StickyNote } from "lucide-react";
import { mockMenuItems } from "../../data/mockData";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

type CartItem = { id: string; name: string; price: number; quantity: number; image: string };

export function CustomerCart() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const tableNum = params.get("table") || "5";

  // Get cart from location state or use defaults
  const initialCart: CartItem[] = location.state?.cart || [
    { id: "1", name: "Paneer Tikka", price: 280, quantity: 2, image: mockMenuItems[0].image },
    { id: "4", name: "Butter Chicken", price: 420, quantity: 1, image: mockMenuItems[3].image },
    { id: "8", name: "Fresh Lime Soda", price: 100, quantity: 2, image: mockMenuItems[7].image },
  ];

  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [showNoteFor, setShowNoteFor] = useState<string | null>(null);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const updated = prev.map((c) => c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c)
        .filter((c) => c.quantity > 0);
      return updated;
    });
  };

  const subtotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    navigate(`/customer/spice-garden/order?table=${tableNum}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-32">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => navigate(`/customer/spice-garden/menu?table=${tableNum}`)}
          className="p-1.5 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize: "17px", fontWeight: 700 }}>Your Cart</h1>
          <p className="text-gray-400" style={{ fontSize: "12px" }}>Table {tableNum} · {cart.reduce((s, c) => s + c.quantity, 0)} items</p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="p-4">
        <AnimatePresence>
          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-3">
                <ShoppingBag size={28} className="text-orange-300" />
              </div>
              <p className="text-gray-900 mb-1" style={{ fontSize: "17px", fontWeight: 700 }}>Your cart is empty</p>
              <p className="text-gray-400 mb-4" style={{ fontSize: "14px" }}>Add some items to get started</p>
              <button
                onClick={() => navigate(`/customer/spice-garden/menu?table=${tableNum}`)}
                className="px-5 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
                style={{ fontSize: "14px", fontWeight: 600 }}
              >
                Browse Menu
              </button>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  className="bg-white rounded-2xl border border-gray-100 p-3"
                >
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <p className="text-gray-900" style={{ fontSize: "14px", fontWeight: 700 }}>{item.name}</p>
                        <button
                          onClick={() => updateQty(item.id, -item.quantity)}
                          className="p-1 text-gray-300 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-orange-500 mb-2" style={{ fontSize: "15px", fontWeight: 800 }}>₹{item.price}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-orange-50 rounded-xl px-2 py-1">
                          <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 bg-orange-500 text-white rounded-lg flex items-center justify-center">
                            <Minus size={11} />
                          </button>
                          <span className="text-orange-600" style={{ fontSize: "14px", fontWeight: 700, minWidth: "16px", textAlign: "center" }}>{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, +1)} className="w-6 h-6 bg-orange-500 text-white rounded-lg flex items-center justify-center">
                            <Plus size={11} />
                          </button>
                        </div>
                        <span className="text-gray-600" style={{ fontSize: "13px", fontWeight: 600 }}>= ₹{item.price * item.quantity}</span>
                        <button
                          onClick={() => setShowNoteFor(showNoteFor === item.id ? null : item.id)}
                          className={`flex items-center gap-1 ml-auto text-xs transition-colors ${notes[item.id] ? "text-orange-500" : "text-gray-400 hover:text-orange-500"}`}
                        >
                          <StickyNote size={13} />
                          <span style={{ fontSize: "11px" }}>Note</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Note input */}
                  <AnimatePresence>
                    {showNoteFor === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-2 overflow-hidden"
                      >
                        <input
                          type="text"
                          placeholder="e.g. Extra spicy, no onions..."
                          value={notes[item.id] || ""}
                          onChange={(e) => setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                          className="w-full px-3 py-2 bg-orange-50 rounded-xl border border-orange-100 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-orange-300 transition-all"
                          style={{ fontSize: "13px" }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary - Fixed at bottom */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-4 shadow-2xl">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500" style={{ fontSize: "14px" }}>Subtotal</span>
              <span className="text-gray-700" style={{ fontSize: "14px" }}>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500" style={{ fontSize: "14px" }}>GST (5%)</span>
              <span className="text-gray-700" style={{ fontSize: "14px" }}>₹{tax}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-100">
              <span className="text-gray-900" style={{ fontSize: "16px", fontWeight: 700 }}>Total</span>
              <span className="text-orange-500" style={{ fontSize: "18px", fontWeight: 800 }}>₹{total}</span>
            </div>
          </div>
          <button
            onClick={handlePlaceOrder}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl transition-colors shadow-md"
            style={{ fontSize: "16px", fontWeight: 700 }}
          >
            Place Order · ₹{total}
          </button>
        </div>
      )}
    </div>
  );
}
