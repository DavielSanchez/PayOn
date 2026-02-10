import { ArrowDownRight, ArrowUpLeft, ChevronRight } from "lucide-react";
import formatMoney from "../utils/formatMoney";
import { activities } from "../data/mockData";

function RecentActivitySummary() {
  return (
    <div className="py-6 px-1">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            Recent Activity
          </h3>
          <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            Monday 21/08/23
          </p>
        </div>
        <button className="flex items-center gap-0.5 text-[#457ae2] font-bold text-sm hover:opacity-70 transition-opacity">
          See all <ChevronRight size={16} strokeWidth={3} />
        </button>
      </div>

      <div className="space-y-1">
        {activities.map((activity) => {
          const isIn = activity.type === "in";

          return (
            <div
              key={activity.id}
              className="group flex items-center p-3 -mx-2 rounded-2xl transition-all duration-200 active:bg-gray-50 cursor-pointer"
            >
              <div
                className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-transform group-active:scale-90 ${
                  isIn
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {isIn ? (
                  <ArrowDownRight size={22} strokeWidth={2.5} />
                ) : (
                  <ArrowUpLeft size={22} strokeWidth={2.5} />
                )}
              </div>

              <div className="flex justify-between items-center w-full ml-4">
                <div className="flex flex-col min-w-0">
                  <p className="text-[16px] font-bold text-gray-900 leading-tight truncate">
                    <span className="text-[#457ae2] font-black">
                      {activity.accountOwnerName.charAt(0)}
                    </span>
                    {activity.accountOwnerName.slice(1)}
                  </p>
                  <p className="text-[13px] text-gray-400 font-medium mt-0.5 truncate">
                    {activity.description}
                  </p>
                </div>

                <div className="text-right ml-4">
                  <p
                    className={`text-[17px] font-black tracking-tight ${
                      isIn ? "text-emerald-600" : "text-gray-900"
                    }`}
                  >
                    {isIn ? "+" : "-"}
                    {formatMoney(activity.amount)}
                  </p>
                  <span className="text-[10px] font-bold text-gray-300 uppercase">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RecentActivitySummary;
