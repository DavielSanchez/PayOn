import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { formatPhoneNumber } from "../utils/formatPhone";
import { ChevronRight, Search, UserPlus } from "lucide-react";
import { initialContacts } from "../data/mockData";

function ContactList({ searchTerm = "", mode = "list" }) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredContacts = useMemo(() => {
    const contacts = initialContacts || [];
    return contacts.filter(
      (contact) =>
        contact?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact?.phone?.includes(searchTerm),
    );
  }, [searchTerm]);

  const handleAction = (contact) => {
    if (mode === "pay") {
      navigate(`/transfer/pay`, { state: { contact } });
    } else {
      console.log("Contact details:", contact);
    }
  };

  const SkeletonItem = () => (
    <div className="w-full flex items-center p-3 gap-4 animate-pulse">
      <div className="w-14 h-14 rounded-full bg-gray-100 shrink-0" />
      <div className="flex flex-col flex-1 gap-2">
        <div className="h-4 w-32 bg-gray-100 rounded-md" />
        <div className="h-3 w-24 bg-gray-50 rounded-md" />
      </div>
      <div className="w-5 h-5 bg-gray-50 rounded-full" />
    </div>
  );

  if (isLoading) {
    return (
      <div className="mt-4 px-2 space-y-2">
        <div className="h-3 w-24 bg-gray-100 rounded-full mb-6 animate-pulse" />
        {[1, 2, 3, 4, 5].map((n) => (
          <SkeletonItem key={n} />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-4">
      <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 px-2">
        {searchTerm ? `Results (${filteredContacts.length})` : "My contacts"}
      </h3>

      <div className="flex flex-col">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact, index) => (
            <div key={contact.id}>
              <button
                onClick={() => handleAction(contact)}
                className="w-full flex items-center p-3 gap-4 group transition-all duration-200 active:scale-[0.97] active:bg-gray-50 rounded-2xl"
              >
                <div className="relative shrink-0">
                  {contact.image ? (
                    <img
                      src={contact.image}
                      className="w-14 h-14 rounded-full object-cover shadow-sm border-2 border-white ring-1 ring-gray-100"
                      alt={contact.name}
                    />
                  ) : (
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold shadow-sm border-2 border-white ring-1 ring-gray-100 ${contact.color || "bg-gray-100"}`}
                    >
                      {contact.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  )}
                </div>

                <div className="flex flex-col text-left flex-1">
                  <span className="text-[17px] font-bold text-gray-900 leading-tight">
                    <span className="text-[#457ae2]">
                      {contact.name?.charAt(0)}
                    </span>
                    {contact.name?.slice(1)}
                  </span>
                  <span className="text-[13px] text-gray-500 font-medium mt-0.5">
                    {formatPhoneNumber(contact.phone)} • {contact.bank}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {mode === "pay" && (
                    <span className="text-[11px] font-black text-[#457ae2] uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                      Pay Now
                    </span>
                  )}
                  <div className="text-gray-300 group-hover:text-[#457ae2] transition-colors">
                    <ChevronRight size={20} strokeWidth={2.5} />
                  </div>
                </div>
              </button>

              {index !== filteredContacts.length - 1 && (
                <div className="ml-[4.5rem] mr-4 border-b border-gray-50" />
              )}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-in fade-in duration-500">
            <div className="w-16 h-16 bg-gray-50 rounded-[22px] flex items-center justify-center mb-4 rotate-3">
              <Search className="text-[#457ae2]" size={28} strokeWidth={2.5} />
            </div>

            <h3 className="text-[18px] font-black text-gray-900 tracking-tight">
              No contacts found
            </h3>
            <p className="text-sm text-gray-400 font-medium mt-2 max-w-[280px] leading-relaxed">
              We couldn't find anyone matching{" "}
              <span className="text-gray-900 font-bold">
                {searchTerm ? `"${searchTerm}"` : "your search"}
              </span>
            </p>

            <button className="mt-8 flex items-center gap-2 bg-[#457ae2] text-white px-8 py-3.5 rounded-2xl font-bold text-[13px] uppercase tracking-widest shadow-lg shadow-blue-100 active:scale-95 transition-all">
              <UserPlus size={18} strokeWidth={2.5} />
              Invite Friends
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactList;
