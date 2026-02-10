import React, { useState } from "react";
import {
  PlusCircle,
  Phone,
  QrCode,
  Landmark,
  CheckCircle2,
} from "lucide-react";
import Drawer from "./Drawer";

function AddNewContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("phone");
  const handleSave = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsOpen(false);
      alert("Contact added successfully!");
    }, 1500);
  };

  const tabs = [
    { id: "phone", label: "Phone", icon: Phone },
    { id: "qr", label: "QR Code", icon: QrCode },
    { id: "bank", label: "Bank", icon: Landmark },
  ];

  return (
    <div className="w-full">
      <button
        onClick={() => setIsOpen(true)}
        className="group w-full p-4 flex items-center justify-center gap-3 bg-blue-50 text-blue-500 rounded-xl transition-all hover:bg-blue-100 active:scale-[0.98]"
      >
        <PlusCircle
          size={24}
          className="group-hover:scale-110 transition-transform"
        />
        <span className="text-lg font-semibold">Add new contact</span>
      </button>

      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add Contact"
      >
        {/* Selector de Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Formulario Dinámico */}
        <form onSubmit={handleSave} className="flex flex-col gap-5 text-left">
          {activeTab === "phone" && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                Phone Number
              </label>
              <input
                required
                type="tel"
                placeholder="+1 234 567 890"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          )}

          {activeTab === "qr" && (
            <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-2xl animate-in fade-in duration-300">
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                <QrCode size={40} className="text-blue-500" />
              </div>
              <p className="text-sm text-gray-500 text-center mb-4">
                Scan your friend's QR code to add them instantly.
              </p>
              <button
                type="button"
                className="text-blue-600 font-bold hover:underline"
              >
                Open Camera
              </button>
            </div>
          )}

          {activeTab === "bank" && (
            <div className="space-y-4 animate-in slide-in-from-left-4 duration-300">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                  Account Holder
                </label>
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                  Bank Account / IBAN
                </label>
                <input
                  required
                  type="text"
                  placeholder="US12 3456 7890..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 mt-1 font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}

          {activeTab !== "qr" && (
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 text-white font-bold rounded-xl p-4 mt-4 shadow-lg active:scale-[0.97] transition-all disabled:bg-gray-300"
            >
              {isLoading ? "Validating..." : "Save Contact"}
            </button>
          )}
        </form>
      </Drawer>
    </div>
  );
}

export default AddNewContact;
