import React from "react";
import { Home, History, Contact2, UserCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const BottomNavigation = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", icon: Home, path: "/home" },
    { name: "Activities", icon: History, path: "/activities" },
    { name: "Contacts", icon: Contact2, path: "/contacts" },
    { name: "Account", icon: UserCircle, path: "/account" },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 px-6 pb-4 pt-2 z-40">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              to={item.path}
              className="relative flex flex-col items-center gap-1 group min-w-[64px]"
            >
              {isActive && (
                <div className="absolute -top-2 w-12 h-1 bg-blue-600 rounded-b-lg" />
              )}

              <div
                className={`transition-colors duration-200 ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              >
                <Icon size={28} strokeWidth={isActive ? 2.5 : 1.5} />
              </div>

              <span
                className={`text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
};

export default BottomNavigation;
