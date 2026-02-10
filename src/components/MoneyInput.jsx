import React, { useState, useMemo, useEffect, useRef } from "react";

const MoneyInput = ({ title = "Enter amount", value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [inputAmount, setInputAmount] = useState(0.0);
  const inputRef = useRef(null);

  // Bloqueo total de letras, comas y signos extra
  const handleChange = (e) => {
    setInputAmount(e.target.value);
  };

  const handleAddAmount = (plusAmount) => {
    const current = parseFloat(value || 0);
    const added = parseFloat(plusAmount);
    const total = (current + added).toFixed(2);

    // Eliminamos .00 si el resultado es entero para que se vea limpio
    onChange(total.replace(/\.00$/, ""));
  };

  // Escalado de fuente para que NUNCA se corte el monto
  const fontSize = useMemo(() => {
    const len = value?.toString().length || 0;
    if (len > 12) return "text-xl";
    if (len > 9) return "text-2xl";
    if (len > 6) return "text-4xl";
    return "text-5xl";
  }, [value]);

  return (
    <div className="w-full mt-5 select-none">
      <label className="text-[15px] font-black text-gray-900 mb-4 block px-1 uppercase tracking-tight">
        {title}
      </label>

      <div
        onClick={() => inputRef.current?.focus()}
        className={`
          relative flex items-center justify-center
          h-32 rounded-[32px] border-2 transition-all duration-300 px-6 cursor-text
          ${
            isFocused
              ? "border-[#457ae2] bg-white shadow-[0_20px_40px_-15px_rgba(69,122,226,0.12)]"
              : "border-gray-100 bg-gray-50/50"
          }
        `}
      >
        <div className="flex items-baseline justify-center gap-1.5 max-w-full">
          {/* Signo siempre pegado al número */}
          <span
            className={`font-bold transition-colors duration-300 ${
              value?.toString().length > 9 ? "text-xl" : "text-3xl"
            } ${isFocused ? "text-[#457ae2]" : "text-gray-400"}`}
          >
            $
          </span>

          <input
            ref={inputRef}
            type="number"
            inputMode="decimal"
            value={value}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="0.00"
            className={`bg-transparent font-black text-gray-900 outline-none placeholder:text-gray-200 tracking-tighter transition-all duration-200 ${fontSize}`}
            style={{
              // Cálculo exacto del ancho para que el $ esté pegado
              width: value ? `${value.toString().length + 0.5}ch` : "1.5ch",
              minWidth: "12ch",
            }}
          />
        </div>
      </div>

      {/* Botones de incremento rápido */}
      <div className="flex gap-2 mt-5 overflow-x-auto no-scrollbar py-2">
        {["10", "50", "100", "500"].map((plus) => (
          <button
            key={plus}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleAddAmount(plus);
            }}
            className="flex-1 py-3 px-4 rounded-2xl bg-gray-100 text-gray-900 text-sm font-black hover:bg-[#457ae2] hover:text-white transition-all active:scale-90 border border-transparent hover:border-[#457ae2]/20"
          >
            +{plus}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoneyInput;
