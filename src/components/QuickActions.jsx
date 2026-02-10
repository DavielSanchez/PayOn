import { Link } from "react-router-dom";
import { quickActions } from "../data/mockData";

function QuickActions() {
  return (
    <div className="py-6 overflow-hidden">
      <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-5 px-1">
        Quick Actions
      </h3>

      <div className="flex items-start justify-between gap-1 overflow-x-auto no-scrollbar pb-2">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              to={action.path}
              key={action.id}
              className="flex flex-col items-center group min-w-[75px] outline-none"
            >
              <div
                className={`
                ${action.color} 
                w-14 h-14 
                flex items-center justify-center 
                rounded-[20px] 
                text-gray-800
                relative
                transition-all duration-300 ease-out
                group-hover:shadow-lg
                group-active:scale-90 
                group-active:brightness-90
              `}
              >
                <div className="absolute inset-0 rounded-[20px] bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />

                <Icon size={26} strokeWidth={2.2} />
              </div>

              <span className="text-[11px] font-bold text-gray-500 mt-3 text-center leading-tight uppercase tracking-tight transition-colors group-active:text-[#457ae2]">
                {action.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;
