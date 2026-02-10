import React from "react";
import { Search } from "lucide-react";

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search
          size={20}
          className="text-gray-400 group-focus-within:text-blue-500 transition-colors"
        />
      </div>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full pl-12 pr-4 py-3 bg-white border border-gray-200 
                     rounded-xl text-gray-900 placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
                     transition-all duration-200 shadow-sm"
      />
    </div>
  );
};

export default SearchInput;
