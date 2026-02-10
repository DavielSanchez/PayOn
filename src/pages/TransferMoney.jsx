import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users } from "lucide-react";
import SearchInput from "../components/SearchInput";
import AddNewContact from "../components/AddNewContact";
import ContactList from "../components/ContactList";
import PageTitle from "../components/PageTitle";

function TransferMoney() {
  const [searchContact, setSearchContact] = useState("");
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="py-6">
        <PageTitle
          title="Transfer to"
          description="Send money to your friends & family"
        />
        <div className="mb-8 sticky top-[80px] z-30 bg-white py-2">
          <SearchInput
            value={searchContact}
            onChange={(e) => setSearchContact(e.target.value)}
          />
        </div>

        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4 px-1">
            <Users size={16} className="text-[#457ae2]" />
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">
              Quick Add
            </h3>
          </div>
          <AddNewContact />
        </section>

        <section>
          <ContactList searchTerm={searchContact} mode="pay" />
        </section>
      </div>
    </div>
  );
}

export default TransferMoney;
