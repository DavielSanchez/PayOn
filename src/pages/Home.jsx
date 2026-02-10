import { Bell } from "lucide-react";
import CardCarousel from "../components/CardCarousel";
import QuickActions from "../components/QuickActions";
import RecentActivitySummary from "../components/RecentActivitySummary";

function Home() {
  return (
    <>
      <div className="p-5">
        <div className="flex items-center justify-between py-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">
                Welcome back
              </span>
              <span className="text-sm">👋</span>
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-0.5">
              <span className="text-[#457ae2]">D</span>aviel Sanchez
            </h2>
          </div>

          <div className="relative group cursor-pointer">
            <div className="p-2.5 rounded-xl bg-gray-50 text-gray-600 group-hover:bg-[#457ae2]/10 group-hover:text-[#457ae2] transition-all duration-300 group-active:scale-90">
              <Bell size={26} strokeWidth={2.2} />
              <span className="absolute top-2 right-2 w-3 h-3 bg-rose-500 border-2 border-white rounded-full"></span>
            </div>
          </div>
        </div>
        <CardCarousel />
        <QuickActions />
        <RecentActivitySummary />
      </div>
    </>
  );
}

export default Home;
