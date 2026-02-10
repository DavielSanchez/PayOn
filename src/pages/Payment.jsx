import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { formatPhoneNumber } from "../utils/formatPhone";
import { ChevronRight } from "lucide-react";
import MoneyInput from "../components/MoneyInput";

function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const contact = state?.contact;

  if (!contact) {
    useEffect(() => {
      navigate("/transfer");
    }, []);
    return null;
  }

  return (
    <>
      <div className="w-full min-h-screen bg-white">
        <div className="pt-6">
          <PageTitle
            title="Transfering ..."
            description="You are sending money to a friend"
          />
        </div>
        <div key={contact.id} className="border-b border-gray-200 pb-3">
          <button className="w-full flex items-center gap-4 group transition-all duration-200 active:scale-[0.97] active:bg-gray-50 rounded-2xl">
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
          </button>
        </div>

        <MoneyInput title="Enter transfer amount" />
      </div>
    </>
  );
}

export default Payment;
