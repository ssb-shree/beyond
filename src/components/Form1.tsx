"use client";

import { useState, useEffect, useRef } from "react";

type Rule = {
  id: number;
  label: string;
  test: (p: string) => boolean;
};

// ---------- HELPERS ----------
const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
};

const sumDigits = (p: string) => (p.match(/\d/g) || []).reduce((a, b) => a + Number(b), 0);

const productDigits = (p: string) => (p.match(/\d/g) || []).reduce((a, b) => a * Number(b), 1);

// ---------- RULES (same as yours) ----------
const rules: Rule[] = [
  { id: 1, label: "Min 20 characters", test: (p) => p.length >= 20 },
  { id: 2, label: "Max 64 characters", test: (p) => p.length <= 64 },
  { id: 3, label: "Starts with lowercase", test: (p) => /^[a-z]/.test(p) },
  { id: 4, label: "Ends with special char", test: (p) => /[^A-Za-z0-9]$/.test(p) },
  { id: 5, label: "No triple repeat", test: (p) => !/(.)\1\1/.test(p) },

  { id: 6, label: "≥3 uppercase", test: (p) => (p.match(/[A-Z]/g) || []).length >= 3 },
  { id: 7, label: "≥4 lowercase", test: (p) => (p.match(/[a-z]/g) || []).length >= 4 },
  { id: 8, label: "≥3 digits", test: (p) => (p.match(/\d/g) || []).length >= 3 },
  { id: 9, label: "≥3 special chars", test: (p) => (p.match(/[^A-Za-z0-9]/g) || []).length >= 3 },

  { id: 10, label: "Digit after 5th position", test: (p) => /\d/.test(p.slice(5)) },
  { id: 11, label: "Uppercase not adjacent", test: (p) => !/[A-Z]{2}/.test(p) },
  { id: 12, label: "Special not adjacent", test: (p) => !/[^A-Za-z0-9]{2}/.test(p) },
  { id: 13, label: "Digits spaced ≥2 apart", test: (p) => !/\d.{0,1}\d/.test(p) },

  { id: 14, label: "No adjacent vowels", test: (p) => !/[aeiou]{2}/i.test(p) },
  { id: 15, label: "Max 2 consonants in row", test: (p) => !/[bcdfghjklmnpqrstvwxyz]{3}/i.test(p) },

  { id: 16, label: "7th char uppercase", test: (p) => !!p[6] && /[A-Z]/.test(p[6]) },
  { id: 17, label: "13th char digit", test: (p) => !!p[12] && /\d/.test(p[12]) },

  { id: 18, label: "No '1234'", test: (p) => !/1234/.test(p) },
  { id: 19, label: "No '4321'", test: (p) => !/4321/.test(p) },

  { id: 20, label: "Contains palindrome", test: (p) => /(.).?\1/.test(p) },

  { id: 21, label: "Digit sum divisible by 3", test: (p) => sumDigits(p) % 3 === 0 },
  { id: 22, label: "Length is prime", test: (p) => isPrime(p.length) },

  { id: 23, label: "Uppercase count even", test: (p) => (p.match(/[A-Z]/g) || []).length % 2 === 0 },
  { id: 24, label: "Digit count odd", test: (p) => (p.match(/\d/g) || []).length % 2 === 1 },

  { id: 25, label: "ASCII sum >1500", test: (p) => p.split("").reduce((a, c) => a + c.charCodeAt(0), 0) > 1500 },

  { id: 26, label: "Has prime digit (2,3,5,7)", test: (p) => /[2357]/.test(p) },
  { id: 27, label: "Has square digit (4,9)", test: (p) => /[49]/.test(p) },
  { id: 28, label: "Has Fibonacci digit", test: (p) => /[12358]/.test(p) },

  { id: 29, label: "Digit product ≠ 0", test: (p) => productDigits(p) !== 0 },

  { id: 30, label: "2nd char special", test: (p) => /[^A-Za-z0-9]/.test(p[1] ?? "") },
  { id: 31, label: "5th not letter", test: (p) => /[^A-Za-z]/.test(p[4] ?? "") },

  { id: 32, label: "9th lowercase", test: (p) => !!p[8] && /[a-z]/.test(p[8]) },
  { id: 33, label: "11th digit", test: (p) => !!p[10] && /\d/.test(p[10]) },
  { id: 34, label: "15th uppercase", test: (p) => !!p[14] && /[A-Z]/.test(p[14]) },

  {
    id: 35,
    label: "Middle char symbol",
    test: (p) => {
      const mid = Math.floor(p.length / 2);
      return /[^A-Za-z0-9]/.test(p[mid] || "");
    },
  },

  { id: 36, label: "Contains leetspeak (@,3,$)", test: (p) => /[@3$]/.test(p) },
  { id: 37, label: "Contains rare symbol (~,^)", test: (p) => /[~^]/.test(p) },

  { id: 38, label: "Has ASCII >90", test: (p) => p.split("").some((c) => c.charCodeAt(0) > 90) },

  { id: 39, label: "Requires shift key", test: (p) => /[A-Z!@#$%^&*]/.test(p) },

  { id: 40, label: "Has mirrored pair", test: (p) => /(.)[\s\S]*\1/.test(p) },

  // -------- Remaining 27 REAL constraints --------
  { id: 41, label: "No spaces", test: (p) => !/\s/.test(p) },
  { id: 42, label: "At least one symbol in first half", test: (p) => /[^A-Za-z0-9]/.test(p.slice(0, p.length / 2)) },
  { id: 43, label: "At least one digit in second half", test: (p) => /\d/.test(p.slice(p.length / 2)) },
  {
    id: 44,
    label: "First half more letters than digits",
    test: (p) => {
      const h = p.slice(0, p.length / 2);
      return (h.match(/[a-z]/gi) || []).length > (h.match(/\d/g) || []).length;
    },
  },
  {
    id: 45,
    label: "Second half more digits than letters",
    test: (p) => {
      const h = p.slice(p.length / 2);
      return (h.match(/\d/g) || []).length > (h.match(/[a-z]/gi) || []).length;
    },
  },
  { id: 46, label: "At least one uppercase in last 5 chars", test: (p) => /[A-Z]/.test(p.slice(-5)) },
  { id: 47, label: "At least one symbol in last 5 chars", test: (p) => /[^A-Za-z0-9]/.test(p.slice(-5)) },
  { id: 48, label: "No same char more than 4 times total", test: (p) => !/(.).*\1.*\1.*\1.*\1/.test(p) },
  { id: 49, label: "At least 1 repeating char exactly twice", test: (p) => /(.)\1/.test(p) },

  { id: 50, label: "Contains alternating pattern (a1a1)", test: (p) => /([a-zA-Z]\d){2}/.test(p) },

  { id: 51, label: "Contains shifted symbol (!,@,#)", test: (p) => /[!@#]/.test(p) },
  { id: 52, label: "No 4 same type in row", test: (p) => !/[a-z]{4}|[A-Z]{4}|\d{4}/.test(p) },

  { id: 53, label: "At least 2 special types", test: (p) => new Set(p.match(/[^A-Za-z0-9]/g) || []).size >= 2 },

  { id: 54, label: "Has vowel", test: (p) => /[aeiou]/i.test(p) },
  { id: 55, label: "Has consonant", test: (p) => /[bcdfghjklmnpqrstvwxyz]/i.test(p) },

  { id: 56, label: "No keyboard sequence (qwerty)", test: (p) => !/qwerty/i.test(p) },
  { id: 57, label: "No abc sequence", test: (p) => !/abc/i.test(p) },

  { id: 58, label: "Contains number >5", test: (p) => /[6-9]/.test(p) },
  { id: 59, label: "Contains number <5", test: (p) => /[1-4]/.test(p) },

  { id: 60, label: "Has both even & odd digits", test: (p) => /[02468]/.test(p) && /[13579]/.test(p) },

  { id: 61, label: "At least 1 char from !@#$%^&*", test: (p) => /[!@#$%^&*]/.test(p) },

  { id: 62, label: "At least 1 rare symbol (~ or ^)", test: (p) => /[~^]/.test(p) },

  { id: 63, label: "Contains letter-digit-letter pattern", test: (p) => /[a-zA-Z]\d[a-zA-Z]/.test(p) },

  {
    id: 64,
    label: "At least 2 uppercase in first half",
    test: (p) => (p.slice(0, p.length / 2).match(/[A-Z]/g) || []).length >= 2,
  },

  {
    id: 65,
    label: "At least 2 digits in last half",
    test: (p) => (p.slice(p.length / 2).match(/\d/g) || []).length >= 2,
  },

  {
    id: 66,
    label: "At least 1 symbol in middle 3 chars",
    test: (p) => {
      const mid = Math.floor(p.length / 2);
      return /[^A-Za-z0-9]/.test(p.slice(mid - 1, mid + 2));
    },
  },

  { id: 67, label: "Contains character ~", test: (p) => /~/.test(p) },
];

// ---------- DUMMY FIELDS ----------
const fields = [
  { name: "First Name", type: "text" },
  { name: "Last Name", type: "text" },
  { name: "Email", type: "email" },
  { name: "Username", type: "text" },
  { name: "Phone", type: "text" },
  { name: "City", type: "text" },
  { name: "Country", type: "text" },
];

// ---------- COMPONENT ----------
export default function AnnoyingForm() {
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(0); // ✅ FIXED
  const containerRef = useRef<HTMLDivElement>(null);

  const failed = rules.filter((r) => !r.test(password));
  const visible = failed.slice(0, 5);

  const fieldsPerStep = 5;
  const visibleFields = fields.slice(step * fieldsPerStep, step * fieldsPerStep + fieldsPerStep); // ✅ FIXED
  if (password == "password") {
    //route to form 2
  }
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [failed.length]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-2xl bg-[#111118] border border-[#2a2a40] rounded-2xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.08)]">
        <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">Annoying Registration Form</h2>

        <div className="text-sm text-gray-400 mb-4 text-center">
          Step {step + 1} of {Math.ceil(fields.length / fieldsPerStep) + 1}
        </div>

        {/* FIELDS */}
        {visibleFields.map((field, index) => (
          <div key={index} className="mb-4">
            <label className="block text-sm mb-1 text-gray-300">{field.name}</label>

            <input
              type={field.type}
              placeholder={`Enter ${field.name}`}
              className="w-full px-3 py-2 rounded-lg bg-[#0f0f16] border border-[#2a2a40] 
                     focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                     transition"
            />
          </div>
        ))}

        {/* PASSWORD STEP */}
        {step === Math.ceil(fields.length / fieldsPerStep) && (
          <>
            <div className="border-t border-[#2a2a40] my-4 pt-4 text-center text-cyan-400">Password Challenge</div>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#0f0f16] border border-[#2a2a40] 
                     focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                     mb-3"
            />

            <div ref={containerRef} className="max-h-40 overflow-y-auto text-sm space-y-1">
              {visible.length > 0 ? (
                visible.map((rule) => (
                  <div key={rule.id} className="text-red-400">
                    ❌ {rule.label}
                  </div>
                ))
              ) : (
                <div className="text-green-400">✅ All 67 rules satisfied</div>
              )}
            </div>
          </>
        )}

        {/* NAV */}
        <div className="flex justify-between mt-6">
          <button
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
            className="px-4 py-2 rounded-lg border border-[#2a2a40] text-gray-300 
                   hover:border-cyan-400 hover:text-white 
                   disabled:opacity-30 transition"
          >
            Back
          </button>

          {step < Math.ceil(fields.length / fieldsPerStep) ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 
                     border border-cyan-500/30 hover:bg-cyan-500/30 transition"
            >
              Next
            </button>
          ) : (
            <button
              disabled={failed.length > 0}
              className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 
                     border border-green-500/30 disabled:opacity-30"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
