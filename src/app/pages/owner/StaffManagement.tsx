import { useState } from "react";
import { Plus, Edit3, ToggleRight, ToggleLeft, ChefHat, User, X } from "lucide-react";
import { motion } from "motion/react";

const mockStaff = [
  { id: "s1", name: "Anita Sharma", role: "Kitchen Chef", phone: "+91 98765 00001", username: "kitchen1", active: true },
  { id: "s2", name: "Ravi Kumar", role: "Waiter", phone: "+91 98765 00002", username: "waiter1", active: true },
  { id: "s3", name: "Priya Patel", role: "Cashier", phone: "+91 98765 00003", username: "cashier1", active: true },
  { id: "s4", name: "Suresh Nair", role: "Kitchen Assistant", phone: "+91 98765 00004", username: "kitchen2", active: false },
];

export function StaffManagement() {
  const [staff, setStaff] = useState(mockStaff);
  const [showModal, setShowModal] = useState(false);

  const toggleActive = (id: string) => {
    setStaff((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "26px", fontWeight: 800 }}>Staff Management</h1>
          <p className="text-gray-500" style={{ fontSize: "15px" }}>{staff.length} staff members · {staff.filter(s => s.active).length} active</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors shadow-md"
          style={{ fontSize: "14px", fontWeight: 600 }}
        >
          <Plus size={16} />
          Add Staff
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {staff.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl border border-gray-100 p-5"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                {member.role.includes("Kitchen") ? (
                  <ChefHat size={22} className="text-orange-500" />
                ) : (
                  <User size={22} className="text-orange-500" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-gray-900" style={{ fontSize: "15px", fontWeight: 700 }}>{member.name}</p>
                  <button onClick={() => toggleActive(member.id)}>
                    {member.active
                      ? <ToggleRight size={22} className="text-green-500" />
                      : <ToggleLeft size={22} className="text-gray-300" />
                    }
                  </button>
                </div>
                <p className="text-orange-500 mb-2" style={{ fontSize: "12px", fontWeight: 500 }}>{member.role}</p>
                <div className="space-y-1">
                  <p className="text-gray-500" style={{ fontSize: "12px" }}>{member.phone}</p>
                  <p className="text-gray-400" style={{ fontSize: "12px", fontFamily: "monospace" }}>@{member.username}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
              <span className={`px-2.5 py-1 rounded-full ${member.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`} style={{ fontSize: "11px", fontWeight: 500 }}>
                {member.active ? "● Active" : "○ Inactive"}
              </span>
              <button className="p-1.5 bg-gray-50 hover:bg-orange-50 text-gray-400 hover:text-orange-500 rounded-lg transition-colors">
                <Edit3 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-gray-900" style={{ fontSize: "18px", fontWeight: 700 }}>Add Staff Member</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-400" /></button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }} className="space-y-4">
              {[
                { label: "Full Name", placeholder: "Staff name" },
                { label: "Role", placeholder: "e.g. Kitchen Chef" },
                { label: "Phone", placeholder: "+91 98765 43210" },
                { label: "Username", placeholder: "Login username" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-gray-700 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>{field.label}</label>
                  <input type="text" placeholder={field.placeholder} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-orange-400 transition-all" style={{ fontSize: "14px" }} />
                </div>
              ))}
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors" style={{ fontSize: "14px", fontWeight: 600 }}>Add Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
