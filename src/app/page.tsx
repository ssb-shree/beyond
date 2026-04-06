"use client";

import Form1 from "@/components/Form1";
import Form2 from "@/components/Form2";
import Form3 from "@/components/Form3";

import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BiDownArrow } from "react-icons/bi";

const formsTab: Record<number, ReactNode> = {
  1: <Form1 />,
  2: <Form2 />,
  3: <Form3 />,
};

export default function Homepage() {
  const [activeForm, setActiveForm] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-between p-6">
      {/* FORM AREA */}
      <div className="w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeForm}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="bg-[#111118] border border-[#2a2a40] rounded-2xl p-6 shadow-[0_0_25px_rgba(0,255,255,0.1)]"
          >
            {activeForm == 0 ? (
              <LandingPage activeForm={activeForm} setActiveForm={setActiveForm} />
            ) : (
              formsTab[activeForm]
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* TABS AT BOTTOM */}

      {activeForm != 0 ? <Tabs activeForm={activeForm} setActiveForm={setActiveForm} /> : <span></span>}
    </div>
  );
}

// ---------------- TABS ----------------

const Tabs = ({ activeForm, setActiveForm }: { activeForm: number; setActiveForm: (n: number) => void }) => {
  const tabs = [
    { id: 1, label: "Form 1" },
    { id: 2, label: "Form 2" },
    { id: 3, label: "Form 3" },
  ];

  return (
    <div className="w-full max-w-md mt-8 flex justify-between bg-[#111118] border border-[#2a2a40] rounded-xl p-2 shadow-lg">
      {tabs.map((tab) => {
        const isActive = activeForm === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveForm(tab.id)}
            className="relative flex-1 py-2 text-sm font-medium transition-all"
          >
            {/* Animated Background */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-cyan-500/20 rounded-lg"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}

            {/* Text */}
            <span className={`relative z-10 ${isActive ? "text-cyan-400" : "text-gray-400 hover:text-gray-200"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

const LandingPage = ({ activeForm, setActiveForm }: { activeForm: number; setActiveForm: (n: number) => void }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-white px-6">
      <div className="text-center space-y-6">
        {/* MAIN TEXT */}
        <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 uppercase">how stress-full a form can be ?!!</h1>

        {/* REAL BUTTON (disguised as text) */}
        <h1
          onClick={() => {
            setActiveForm(1);
          }}
          className="text-xl md:text-2xl text-gray-300 capitalize transition  underline-offset-4"
        >
          try forms <BiDownArrow />
        </h1>

        {/* FAKE BUTTON */}
        <Link
          href={"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
          className="mt-4 px-6 py-2 rounded-lg 
                     bg-[#111118] border border-[#2a2a40] 
                     text-gray-400 cursor-not-allowed 
                     hover:border-red-400 hover:text-red-400 transition"
        >
          Try Forms
        </Link>
      </div>
    </div>
  );
};
