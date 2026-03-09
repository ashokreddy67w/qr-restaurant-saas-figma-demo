import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Search, ShoppingCart, Star, SlidersHorizontal, ArrowLeft, MessageCircle, X, Plus, Minus, Leaf } from "lucide-react";
import { mockMenuItems, mockMenuCategories } from "../../data/mockData";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

type CartItem = { id: string; name: string; price: number; quantity: number; image: string };

const quickSuggestions = [
  { label: "Best Sellers", filter: "bestseller" },
  { label: "Veg Options", filter: "veg" },
  { label: "Non-Veg Options", filter: "nonveg" },
  { label: "Under ₹200", filter: "budget" },
];

export function CustomerMenu() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tableNum = params.get("table") || "5";

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [filterVeg, setFilterVeg] = useState<"all" | "veg" | "nonveg">("all");
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showChat, setShowChat] = useState(false);

  const addToCart = (item: typeof mockMenuItems[0]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1, image: item.image }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const item = prev.find((c) => c.id === id);
      if (item && item.quantity > 1) return prev.map((c) => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
      return prev.filter((c) => c.id !== id);
    });
  };

  const getCartQty = (id: string) => cart.find((c) => c.id === id)?.quantity || 0;
  const totalItems = cart.reduce((s, c) => s + c.quantity, 0);

  const filtered = mockMenuItems.filter((item) => {
    if (!item.isAvailable) return false;
    const matchesCat = activeCategory === "all" || item.categoryId === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesVeg = filterVeg === "all" || (filterVeg === "veg" ? item.isVeg : !item.isVeg);
    const matchesBest = !bestSellersOnly || item.isBestSeller;
    return matchesCat && matchesSearch && matchesVeg && matchesBest;
  });

  const handleChatSuggestion = (suggestion: typeof quickSuggestions[0]) => {
    setShowChat(false);
    if (suggestion.filter === "bestseller") setBestSellersOnly(true);
    if (suggestion.filter === "veg") setFilterVeg("veg");
    if (suggestion.filter === "nonveg") setFilterVeg("nonveg");
    if (suggestion.filter === "budget") setSearch("");
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative pb-24">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 border-b border-gray-100">
        <div className="bg-orange-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(`/customer/spice-garden?table=${tableNum}`)} className="p-1 text-white/70 hover:text-white">
              <ArrowLeft size={20} />
            </button>
            <div className="text-center">
              <p className="text-white" style={{ fontSize: "15px", fontWeight: 700 }}>The Spice Garden</p>
              <p className="text-orange-100" style={{ fontSize: "11px" }}>Table {tableNum}</p>
            </div>
            <button
              onClick={() => navigate(`/customer/spice-garden/cart?table=${tableNum}`, { state: { cart } })}
              className="relative p-1.5 text-white"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-white text-orange-500 rounded-full flex items-center justify-center"
                  style={{ fontSize: "11px", fontWeight: 800 }}
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Search row */}
        <div className="px-4 py-3 flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-100 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-gray-200 transition-all"
              style={{ fontSize: "14px" }}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl border transition-all ${showFilters ? "bg-orange-500 border-orange-500 text-white" : "bg-gray-100 border-gray-100 text-gray-500"}`}
          >
            <SlidersHorizontal size={17} />
          </button>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-gray-100"
            >
              <div className="px-4 py-3 flex flex-wrap gap-2">
                {[
                  { label: "All", action: () => { setFilterVeg("all"); setBestSellersOnly(false); }, active: filterVeg === "all" && !bestSellersOnly },
                  { label: "Veg Only", action: () => setFilterVeg("veg"), active: filterVeg === "veg" },
                  { label: "Non-Veg", action: () => setFilterVeg("nonveg"), active: filterVeg === "nonveg" },
                  { label: "Best Sellers", action: () => setBestSellersOnly(!bestSellersOnly), active: bestSellersOnly },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    onClick={btn.action}
                    className={`px-3 py-1.5 rounded-full border text-sm transition-all ${btn.active ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-gray-200 text-gray-600"}`}
                    style={{ fontSize: "12px", fontWeight: 500 }}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category tabs */}
        <div className="flex gap-2 px-4 py-2 overflow-x-auto border-t border-gray-100">
          {[{ id: "all", name: "All", icon: "🍽" }, ...mockMenuCategories].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full whitespace-nowrap transition-all flex-shrink-0 ${
                activeCategory === cat.id
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
              style={{ fontSize: "12px", fontWeight: activeCategory === cat.id ? 600 : 400 }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400" style={{ fontSize: "15px" }}>No items found</p>
          </div>
        ) : (
          filtered.map((item) => {
            const qty = getCartQty(item.id);
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex gap-3 p-3">
                {/* Image */}
                <div className="relative w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.isBestSeller && (
                    <div className="absolute top-1 left-1 flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-400 rounded-full">
                      <Star size={7} fill="white" className="text-white" />
                      <span className="text-yellow-900" style={{ fontSize: "8px", fontWeight: 700 }}>BEST</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${item.isVeg ? "border-green-500" : "border-red-500"}`}>
                        <div className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                      </div>
                      <p className="text-gray-900 truncate" style={{ fontSize: "14px", fontWeight: 700 }}>{item.name}</p>
                    </div>
                    <p className="text-gray-400 line-clamp-2" style={{ fontSize: "11px", lineHeight: 1.4 }}>{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-orange-500" style={{ fontSize: "16px", fontWeight: 800 }}>₹{item.price}</span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(item)}
                        className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors active:scale-95"
                        style={{ fontSize: "13px", fontWeight: 600 }}
                      >
                        Add +
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-orange-50 rounded-xl px-2 py-1">
                        <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 bg-orange-500 text-white rounded-lg flex items-center justify-center">
                          <Minus size={12} />
                        </button>
                        <span className="text-orange-600" style={{ fontSize: "14px", fontWeight: 700, minWidth: "16px", textAlign: "center" }}>{qty}</span>
                        <button onClick={() => addToCart(item)} className="w-6 h-6 bg-orange-500 text-white rounded-lg flex items-center justify-center">
                          <Plus size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Cart Button */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4"
          >
            <button
              onClick={() => navigate(`/customer/spice-garden/cart?table=${tableNum}`, { state: { cart } })}
              className="w-full flex items-center justify-between px-5 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 bg-orange-600 rounded-lg flex items-center justify-center" style={{ fontSize: "13px", fontWeight: 700 }}>
                  {totalItems}
                </span>
                <span style={{ fontSize: "15px", fontWeight: 600 }}>View Cart</span>
              </div>
              <span style={{ fontSize: "16px", fontWeight: 700 }}>
                ₹{cart.reduce((s, c) => s + c.price * c.quantity, 0)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Assist Button */}
      <button
        onClick={() => setShowChat(true)}
        className="fixed bottom-6 right-4 w-14 h-14 bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:bg-gray-800 transition-colors"
        style={{ display: totalItems > 0 ? "none" : "flex" }}
      >
        <MessageCircle size={22} />
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-t-3xl shadow-2xl z-50 p-5"
            style={{ maxHeight: "70vh" }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <MessageCircle size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-900" style={{ fontSize: "15px", fontWeight: 700 }}>Menu Assistant</p>
                  <p className="text-green-500" style={{ fontSize: "11px" }}>● Online</p>
                </div>
              </div>
              <button onClick={() => setShowChat(false)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <p className="text-gray-700" style={{ fontSize: "14px" }}>Hi! 👋 What are you in the mood for?</p>
            </div>

            <p className="text-gray-400 mb-3" style={{ fontSize: "12px", fontWeight: 500 }}>QUICK SUGGESTIONS</p>
            <div className="space-y-2">
              {quickSuggestions.map((sug) => (
                <button
                  key={sug.label}
                  onClick={() => handleChatSuggestion(sug)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-xl transition-colors border border-orange-100"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  <span>{sug.label}</span>
                  <span className="text-orange-400">→</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat backdrop */}
      {showChat && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowChat(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}
    </div>
  );
}
