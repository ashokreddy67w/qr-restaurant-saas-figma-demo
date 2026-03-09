import { useState } from "react";
import { Plus, Edit3, Search, ToggleLeft, ToggleRight, Star, Leaf, X } from "lucide-react";
import { mockMenuCategories, mockMenuItems } from "../../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function MenuManagement() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(mockMenuItems);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<null | typeof mockMenuItems[0]>(null);

  const toggleAvailability = (id: string) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, isAvailable: !i.isAvailable } : i));
  };

  const filtered = items.filter((item) => {
    const matchesCat = activeCategory === "all" || item.categoryId === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Menu Management</h1>
          <p className="text-gray-500" style={{ fontSize: "15px" }}>{items.length} items across {mockMenuCategories.length} categories</p>
        </div>
        <button
          onClick={() => { setEditItem(null); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-md"
          style={{ fontSize: "14px", fontWeight: 600 }}
        >
          <Plus size={16} />
          Add Menu Item
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-1">
        {[{ id: "all", name: "All Items", icon: "🍽", count: items.length }, ...mockMenuCategories].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all border ${
              activeCategory === cat.id
                ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                : "bg-white text-gray-600 border-gray-200 hover:border-orange-200 hover:text-orange-600"
            }`}
            style={{ fontSize: "13px", fontWeight: 500 }}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
            <span className={`px-1.5 py-0.5 rounded-full ${
              activeCategory === cat.id ? "bg-orange-400" : "bg-gray-100 text-gray-500"
            }`} style={{ fontSize: "11px" }}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search menu items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
          style={{ fontSize: "14px" }}
        />
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.04 }}
              className={`bg-white rounded-2xl border overflow-hidden transition-all ${
                item.isAvailable ? "border-gray-100" : "border-gray-100 opacity-60"
              }`}
            >
              {/* Image */}
              <div className="relative h-40 bg-gray-100 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {item.isBestSeller && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-yellow-400 text-yellow-900 rounded-full" style={{ fontSize: "10px", fontWeight: 700 }}>
                      <Star size={8} fill="currentColor" /> BESTSELLER
                    </span>
                  )}
                </div>
                {/* Veg/Non-veg indicator */}
                <div className="absolute top-2 right-2">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    item.isVeg ? "border-green-500 bg-white" : "border-red-500 bg-white"
                  }`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                  </div>
                </div>
                {!item.isAvailable && (
                  <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                    <span className="bg-white text-gray-700 px-3 py-1 rounded-full" style={{ fontSize: "12px", fontWeight: 600 }}>
                      Unavailable
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-gray-900" style={{ fontSize: "15px", fontWeight: 700 }}>{item.name}</h3>
                </div>
                <p className="text-gray-400 mb-3 line-clamp-2" style={{ fontSize: "12px", lineHeight: 1.5 }}>{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-orange-500" style={{ fontSize: "17px", fontWeight: 800 }}>₹{item.price}</span>
                  <div className="flex items-center gap-2">
                    {/* Availability toggle */}
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                      title="Toggle availability"
                    >
                      {item.isAvailable
                        ? <ToggleRight size={22} className="text-green-500" />
                        : <ToggleLeft size={22} className="text-gray-300" />
                      }
                    </button>
                    <button
                      onClick={() => { setEditItem(item); setShowModal(true); }}
                      className="p-1.5 bg-orange-50 hover:bg-orange-100 text-orange-500 rounded-lg transition-colors"
                    >
                      <Edit3 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-gray-900" style={{ fontSize: "18px", fontWeight: 700 }}>
                  {editItem ? "Edit Menu Item" : "Add Menu Item"}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                  <X size={18} className="text-gray-400" />
                </button>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Item Name</label>
                  <input
                    type="text"
                    defaultValue={editItem?.name || ""}
                    placeholder="e.g. Paneer Tikka"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-orange-400 transition-all"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Description</label>
                  <textarea
                    defaultValue={editItem?.description || ""}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-orange-400 transition-all resize-none"
                    style={{ fontSize: "14px" }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Price (₹)</label>
                    <input
                      type="number"
                      defaultValue={editItem?.price || ""}
                      placeholder="0"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-orange-400 transition-all"
                      style={{ fontSize: "14px" }}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>Category</label>
                    <select
                      defaultValue={editItem?.categoryId || "starters"}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-orange-400 text-gray-700"
                      style={{ fontSize: "14px" }}
                    >
                      {mockMenuCategories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked={editItem?.isVeg} className="w-4 h-4 accent-green-500" />
                    <span style={{ fontSize: "13px" }}>Vegetarian</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked={editItem?.isBestSeller} className="w-4 h-4 accent-yellow-500" />
                    <span style={{ fontSize: "13px" }}>Best Seller</span>
                  </label>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-sm" style={{ fontSize: "14px", fontWeight: 600 }}>
                    {editItem ? "Save Changes" : "Add Item"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
