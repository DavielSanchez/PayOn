import React, { useState, useRef, useEffect } from "react";

const Drawer = ({ isOpen, onClose, title, children, footer }) => {
  const [translateY, setTranslateY] = useState(100); // Empieza abajo (100%)
  const [isDragging, setIsDragging] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  const startYRef = useRef(0);
  const currentYRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setTimeout(() => setTranslateY(0), 10);
    } else {
      setTranslateY(100);
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const handleDragStart = (e) => {
    setIsDragging(true);
    startYRef.current = e.touches ? e.touches[0].clientY : e.clientY;
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const currentY = e.touches ? e.touches[0].clientY : e.clientY;
    const diff = currentY - startYRef.current;

    if (diff > 0) {
      setTranslateY(diff);
      currentYRef.current = diff;
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (currentYRef.current > 100) {
      onClose();
    } else {
      setTranslateY(0);
    }
    currentYRef.current = 0;
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center transition-opacity duration-300 ${
        isOpen
          ? "bg-black/40 opacity-100"
          : "bg-black/0 opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div
        className={`relative bg-white w-full max-w-md rounded-t-[32px] p-6 pb-10 shadow-2xl touch-none
                   ${isDragging ? "transition-none" : "transition-transform duration-300 ease-out"}`}
        style={{
          transform: `translateY(${translateY}${isDragging ? "px" : "%"})`,
          willChange: "transform",
        }}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8 cursor-grab active:cursor-grabbing" />

        {title && (
          <h2 className="text-center text-2xl font-bold text-gray-800 mb-6 tracking-tight">
            {title}
          </h2>
        )}

        <div className="max-h-[70vh] overflow-y-auto">{children}</div>

        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </div>
  );
};

export default Drawer;
