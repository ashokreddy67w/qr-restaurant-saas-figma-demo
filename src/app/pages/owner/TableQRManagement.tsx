import { useState } from "react";
import { QrCode, Plus, Download, Copy, X, Users, CheckCircle, Clock } from "lucide-react";
import { mockTables } from "../../data/mockData";
import { motion, AnimatePresence } from "motion/react";

export function TableQRManagement() {
  const [tables, setTables] = useState(mockTables);
  const [selectedTable, setSelectedTable] = useState<typeof mockTables[0] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (tableNum: number) => {
    navigator.clipboard.writeText(`https://order.platform.com/spice-garden?table=${tableNum}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addTable = () => {
    const newNum = tables.length + 1;
    setTables((prev) => [
      ...prev,
      { id: `t${newNum}`, number: newNum, seats: 4, status: "available", activeOrder: null },
    ]);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Tables & QR Codes</h1>
          <p className="text-gray-500" style={{ fontSize: "15px" }}>
            {tables.length} tables · {tables.filter(t => t.status === "occupied").length} occupied · {tables.filter(t => t.status === "available").length} available
          </p>
        </div>
        <button
          onClick={addTable}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-md"
          style={{ fontSize: "14px", fontWeight: 600 }}
        >
          <Plus size={16} />
          Add Table
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mb-6 p-4 bg-white rounded-xl border border-gray-100">
        {[
          { color: "bg-orange-400", label: "Occupied" },
          { color: "bg-green-400", label: "Available" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded ${item.color}`} />
            <span className="text-gray-600" style={{ fontSize: "13px" }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-4 gap-4">
        {tables.map((table, i) => (
          <motion.div
            key={table.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className={`bg-white rounded-2xl border-2 p-5 cursor-pointer hover:shadow-md transition-all ${
              table.status === "occupied"
                ? "border-orange-200 hover:border-orange-300"
                : "border-gray-100 hover:border-green-200"
            }`}
          >
            {/* Status indicator */}
            <div className="flex items-center justify-between mb-4">
              <div className={`w-3 h-3 rounded-full ${
                table.status === "occupied" ? "bg-orange-400" : "bg-green-400"
              }`} />
              <div className="flex items-center gap-1.5 text-gray-400">
                <Users size={13} />
                <span style={{ fontSize: "12px" }}>{table.seats}</span>
              </div>
            </div>

            {/* Table number */}
            <div className="text-center mb-4">
              <p className="text-gray-400" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>Table</p>
              <p className="text-gray-900" style={{ fontSize: "32px", fontWeight: 800 }}>{table.number}</p>
            </div>

            {/* Status */}
            {table.status === "occupied" && table.activeOrder ? (
              <div className="flex items-center gap-1.5 justify-center mb-4">
                <Clock size={12} className="text-orange-500" />
                <span className="text-orange-600" style={{ fontSize: "12px", fontWeight: 500 }}>{table.activeOrder}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 justify-center mb-4">
                <CheckCircle size={12} className="text-green-500" />
                <span className="text-green-600" style={{ fontSize: "12px", fontWeight: 500 }}>Available</span>
              </div>
            )}

            {/* QR Button */}
            <button
              onClick={() => setSelectedTable(table)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-gray-50 hover:bg-orange-50 text-gray-600 hover:text-orange-600 rounded-xl transition-colors border border-gray-100 hover:border-orange-200"
              style={{ fontSize: "12px", fontWeight: 500 }}
            >
              <QrCode size={14} />
              View QR
            </button>
          </motion.div>
        ))}
      </div>

      {/* QR Preview Modal */}
      <AnimatePresence>
        {selectedTable && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setSelectedTable(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-gray-900" style={{ fontSize: "18px", fontWeight: 700 }}>Table {selectedTable.number}</h2>
                  <p className="text-gray-400" style={{ fontSize: "13px" }}>QR Code</p>
                </div>
                <button onClick={() => setSelectedTable(null)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-400" />
                </button>
              </div>

              {/* QR Code Placeholder */}
              <div className="flex items-center justify-center p-8 bg-gray-50 rounded-2xl mb-5 border border-gray-100">
                <div className="relative">
                  {/* SVG QR code mockup */}
                  <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                    {/* Corner squares */}
                    <rect x="8" y="8" width="44" height="44" rx="4" fill="none" stroke="#111827" strokeWidth="6"/>
                    <rect x="18" y="18" width="24" height="24" rx="2" fill="#111827"/>
                    <rect x="108" y="8" width="44" height="44" rx="4" fill="none" stroke="#111827" strokeWidth="6"/>
                    <rect x="118" y="18" width="24" height="24" rx="2" fill="#111827"/>
                    <rect x="8" y="108" width="44" height="44" rx="4" fill="none" stroke="#111827" strokeWidth="6"/>
                    <rect x="18" y="118" width="24" height="24" rx="2" fill="#111827"/>
                    {/* Center pattern */}
                    {[0,1,2,3,4,5,6].map(row => (
                      [0,1,2,3,4,5,6].map(col => {
                        const val = (row + col + row*col) % 3 === 0;
                        if (!val) return null;
                        if ((row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2)) return null;
                        return (
                          <rect
                            key={`${row}-${col}`}
                            x={60 + col * 6}
                            y={60 + row * 6}
                            width="5"
                            height="5"
                            rx="1"
                            fill="#111827"
                          />
                        );
                      })
                    ))}
                    {/* Extra dots */}
                    {[62,70,80,90,100].map((x, i) => (
                      <rect key={`d${i}`} x={x} y={62 + i * 8} width="5" height="5" rx="1" fill="#111827" />
                    ))}
                    {/* Center logo */}
                    <rect x="68" y="68" width="24" height="24" rx="4" fill="#f97316"/>
                    <text x="80" y="84" textAnchor="middle" fill="white" fontSize="12">🍽</text>
                  </svg>
                </div>
              </div>

              {/* URL */}
              <div className="bg-gray-50 rounded-xl px-4 py-2.5 mb-4 border border-gray-100">
                <p className="text-gray-500 text-center truncate" style={{ fontSize: "12px", fontFamily: "monospace" }}>
                  order.platform.com/spice-garden?table={selectedTable.number}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleCopyLink(selectedTable.number)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl transition-colors border border-gray-200"
                  style={{ fontSize: "13px", fontWeight: 500 }}
                >
                  <Copy size={14} />
                  {copied ? "Copied!" : "Copy Link"}
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-sm"
                  style={{ fontSize: "13px", fontWeight: 600 }}
                >
                  <Download size={14} />
                  Download QR
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
