"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function TrollForm() {
  const [moveCount, setMoveCount] = useState(0);
  const [position, setPosition] = useState({ top: 120, left: 120 });
  const maxMoves = 5;

  const handleHover = () => {
    if (moveCount < maxMoves) {
      const randomTop = Math.floor(Math.random() * 250);
      const randomLeft = Math.floor(Math.random() * 250);

      setPosition({ top: randomTop, left: randomLeft });
      setMoveCount((prev) => prev + 1);
    } else {
      alert("Form submitted successfully 😈");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (moveCount >= maxMoves) {
      alert("Form submitted successfully 😈");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 text-white">
      <div className="relative w-full max-w-md bg-[#111118] border border-[#2a2a40] rounded-2xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.08)]">
        <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">Basic Form (Try Catching It 🤡)</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full px-3 py-2 rounded-lg 
                   bg-[#0f0f16] border border-[#2a2a40] 
                   focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                   transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full px-3 py-2 rounded-lg 
                   bg-[#0f0f16] border border-[#2a2a40] 
                   focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 
                   transition"
          />

          <textarea
            placeholder="Your Message"
            required
            rows={4}
            className="w-full px-3 py-2 rounded-lg 
                   bg-[#0f0f16] border border-[#2a2a40] 
                   focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 
                   transition resize-none"
          />
        </form>

        {/* FLOATING BUTTON */}
        <motion.button
          type="submit"
          onMouseEnter={handleHover}
          animate={{
            top: position.top,
            left: position.left,
          }}
          transition={{ type: "spring", stiffness: 300 }}
          className="absolute px-4 py-2 rounded-lg 
                 bg-cyan-500/20 text-cyan-400 
                 border border-cyan-500/30 
                 hover:bg-cyan-500/30 
                 shadow-[0_0_15px_rgba(0,255,255,0.3)]
                 cursor-pointer"
          style={{ position: "absolute" }}
        >
          Submit
        </motion.button>
      </div>
    </div>
  );
}
