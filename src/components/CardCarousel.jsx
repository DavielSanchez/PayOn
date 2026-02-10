import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { cards } from "../data/mockData";

const CardCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onDragEnd = (_, info) => {
    if (info.offset.x < -50 && activeIndex < cards.length - 1)
      setActiveIndex(activeIndex + 1);
    if (info.offset.x > 50 && activeIndex > 0) setActiveIndex(activeIndex - 1);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto py-4">
      <div className="w-full overflow-hidden p-2">
        <motion.div
          className="flex gap-4"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={onDragEnd}
          animate={{
            x: `calc(-${activeIndex * 100}% - ${activeIndex * 16}px)`,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="min-w-full flex rounded-2xl overflow-hidden shadow-md border border-gray-100 h-48 bg-white cursor-grab active:cursor-grabbing"
              animate={{ scale: index === activeIndex ? 1 : 0.95 }}
            >
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 text-left">
                    Balance
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 text-left">
                    ${card.balance}
                  </h2>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-400 mb-1 text-left">
                    Card number
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600 tracking-wider">
                      {card.cardNumber}
                    </span>
                    <Eye size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>
              <div
                className={`w-24 ${card.color} relative flex items-start justify-center pt-6`}
              >
                <div className="relative flex">
                  <div className="w-6 h-6 rounded-full bg-white/30" />
                  <div className="w-6 h-6 rounded-full bg-white/30 -ml-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="flex gap-2 mt-6">
        {cards.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 transition-all duration-300 rounded-full ${activeIndex === i ? "w-6 bg-blue-600" : "w-2 bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CardCarousel;
