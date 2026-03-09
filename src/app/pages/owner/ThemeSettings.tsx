import { useState } from "react";
import { LayoutGrid, List, Check } from "lucide-react";
import { mockMenuItems, mockMenuCategories } from "../../data/mockData";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const presetColors = [
  { name: "Orange", primary: "#f97316", secondary: "#fb923c" },
  { name: "Red", primary: "#ef4444", secondary: "#f87171" },
  { name: "Purple", primary: "#8b5cf6", secondary: "#a78bfa" },
  { name: "Green", primary: "#22c55e", secondary: "#4ade80" },
  { name: "Blue", primary: "#3b82f6", secondary: "#60a5fa" },
  { name: "Teal", primary: "#14b8a6", secondary: "#2dd4bf" },
];

const fonts = ["Inter", "Poppins", "Roboto", "Nunito", "Lato"];
const radiusOptions = [
  { label: "None", value: "0px" },
  { label: "Small", value: "6px" },
  { label: "Medium", value: "12px" },
  { label: "Large", value: "20px" },
  { label: "Full", value: "999px" },
];

export function ThemeSettings() {
  const [primaryColor, setPrimaryColor] = useState("#f97316");
  const [secondaryColor, setSecondaryColor] = useState("#fb923c");
  const [font, setFont] = useState("Inter");
  const [radius, setRadius] = useState("12px");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [saved, setSaved] = useState(false);

  const handlePreset = (preset: typeof presetColors[0]) => {
    setPrimaryColor(preset.primary);
    setSecondaryColor(preset.secondary);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Theme Customization</h1>
        <p className="text-gray-500" style={{ fontSize: "15px" }}>Customize the appearance of your customer menu</p>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Settings Panel */}
        <div className="col-span-2 space-y-5">
          {/* Color Presets */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-4" style={{ fontSize: "15px", fontWeight: 700 }}>Color Presets</h2>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {presetColors.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => handlePreset(preset)}
                  className={`relative h-10 rounded-xl transition-all border-2 overflow-hidden ${
                    primaryColor === preset.primary ? "border-gray-900" : "border-transparent"
                  }`}
                  style={{ background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})` }}
                >
                  {primaryColor === preset.primary && (
                    <Check size={14} className="absolute inset-0 m-auto text-white drop-shadow" />
                  )}
                  <span className="sr-only">{preset.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-500 mb-2" style={{ fontSize: "12px", fontWeight: 500 }}>Primary Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5 bg-white"
                  />
                  <span className="text-gray-600" style={{ fontSize: "13px", fontFamily: "monospace" }}>{primaryColor}</span>
                </div>
              </div>
              <div>
                <label className="block text-gray-500 mb-2" style={{ fontSize: "12px", fontWeight: 500 }}>Secondary Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5 bg-white"
                  />
                  <span className="text-gray-600" style={{ fontSize: "13px", fontFamily: "monospace" }}>{secondaryColor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Font */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-3" style={{ fontSize: "15px", fontWeight: 700 }}>Font Family</h2>
            <div className="space-y-2">
              {fonts.map((f) => (
                <button
                  key={f}
                  onClick={() => setFont(f)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all border ${
                    font === f
                      ? "border-orange-300 bg-orange-50"
                      : "border-gray-100 bg-gray-50 hover:border-gray-200"
                  }`}
                >
                  <span style={{ fontSize: "14px", fontFamily: f, fontWeight: font === f ? 600 : 400, color: font === f ? primaryColor : "#374151" }}>
                    {f}
                  </span>
                  {font === f && <Check size={14} style={{ color: primaryColor }} />}
                </button>
              ))}
            </div>
          </div>

          {/* Button Radius */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-3" style={{ fontSize: "15px", fontWeight: 700 }}>Button Radius</h2>
            <div className="flex gap-2 flex-wrap">
              {radiusOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRadius(opt.value)}
                  className={`px-3 py-2 border transition-all ${
                    radius === opt.value
                      ? "border-orange-400 bg-orange-50 text-orange-600"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                  style={{ fontSize: "12px", fontWeight: 500, borderRadius: opt.value === "999px" ? "999px" : "8px" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Layout */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-gray-900 mb-3" style={{ fontSize: "15px", fontWeight: 700 }}>Menu Layout</h2>
            <div className="flex gap-3">
              <button
                onClick={() => setLayout("grid")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                  layout === "grid" ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-100 text-gray-500 hover:border-gray-200"
                }`}
              >
                <LayoutGrid size={18} />
                <span style={{ fontSize: "13px", fontWeight: 500 }}>Grid</span>
              </button>
              <button
                onClick={() => setLayout("list")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                  layout === "list" ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-100 text-gray-500 hover:border-gray-200"
                }`}
              >
                <List size={18} />
                <span style={{ fontSize: "13px", fontWeight: 500 }}>List</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3.5 text-white rounded-xl transition-all shadow-md"
            style={{ fontSize: "15px", fontWeight: 600, backgroundColor: saved ? "#22c55e" : primaryColor }}
          >
            {saved ? "✓ Theme Saved!" : "Save Theme"}
          </button>
        </div>

        {/* Live Preview */}
        <div className="col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-4">
            {/* Preview header */}
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <span className="text-gray-500" style={{ fontSize: "13px", fontWeight: 500 }}>Live Preview</span>
              <span className="text-gray-400" style={{ fontSize: "12px" }}>Customer Menu View</span>
            </div>

            {/* Mock phone preview */}
            <div className="p-4">
              <div className="max-w-sm mx-auto bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" style={{ fontFamily: font }}>
                {/* Restaurant header */}
                <div className="p-4" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}>
                  <p className="text-white/80" style={{ fontSize: "11px" }}>Table 5 · The Spice Garden</p>
                  <p className="text-white" style={{ fontSize: "18px", fontWeight: 800 }}>Our Menu</p>
                </div>

                {/* Category tabs */}
                <div className="flex gap-2 px-3 py-2.5 overflow-x-auto border-b border-gray-100">
                  {mockMenuCategories.map((cat, i) => (
                    <span
                      key={cat.id}
                      className="px-3 py-1 text-white whitespace-nowrap flex-shrink-0"
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        borderRadius: radius,
                        backgroundColor: i === 0 ? primaryColor : "#f3f4f6",
                        color: i === 0 ? "white" : "#6b7280",
                      }}
                    >
                      {cat.icon} {cat.name}
                    </span>
                  ))}
                </div>

                {/* Menu items */}
                <div className={`p-3 ${layout === "grid" ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2"}`}>
                  {mockMenuItems.slice(0, layout === "grid" ? 4 : 3).map((item) => (
                    layout === "grid" ? (
                      <div key={item.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        <div className="h-20 bg-gray-100 overflow-hidden">
                          <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-2">
                          <p className="text-gray-900 truncate" style={{ fontSize: "11px", fontWeight: 600 }}>{item.name}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span style={{ fontSize: "11px", fontWeight: 700, color: primaryColor }}>₹{item.price}</span>
                            <span className="px-2 py-0.5 text-white" style={{ fontSize: "9px", backgroundColor: primaryColor, borderRadius: radius, fontWeight: 600 }}>+ Add</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div key={item.id} className="flex gap-2 p-2 bg-gray-50 rounded-xl">
                        <div className="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900" style={{ fontSize: "12px", fontWeight: 600 }}>{item.name}</p>
                          <p className="text-gray-400 line-clamp-1" style={{ fontSize: "10px" }}>{item.description}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span style={{ fontSize: "12px", fontWeight: 700, color: primaryColor }}>₹{item.price}</span>
                            <span className="px-2.5 py-0.5 text-white" style={{ fontSize: "10px", backgroundColor: primaryColor, borderRadius: radius, fontWeight: 600 }}>Add</span>
                          </div>
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
