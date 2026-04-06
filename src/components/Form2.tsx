"use client";

import { useState } from "react";

export default function AdditionalDetailsForm() {
  const initialState = {
    occupation: "",
    company: "",
    experience: "",
    skills: "",
    education: "",
    linkedin: "",
    github: "",
    portfolio: "",
    preferredWork: "",
    availability: "",
    salaryExpectation: "",
    relocation: "",
    workMode: "",
    hobbies: "",
    bio: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [submittedData, setSubmittedData] = useState<typeof initialState | null>(null);
  const [isSecondAttempt, setIsSecondAttempt] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Strict comparison
  const isMatch = (a: typeof initialState, b: typeof initialState) => {
    return Object.keys(a).every((key) => a[key as keyof typeof a] === b[key as keyof typeof b]);
  };

  const handleSubmit = () => {
    const emptyFields = Object.entries(formData).filter(([_, value]) => !value || value.trim() === "");

    if (emptyFields.length > 0) {
      const fieldNames = emptyFields.map(([key]) => key).join(", ");
      alert(`Please fill all fields: ${fieldNames}`);
      return;
    }

    // continue submission
    console.log("All fields filled:", formData);

    if (!isSecondAttempt) {
      // First submission → store + reset
      setSubmittedData(formData);
      setFormData(initialState);
      setIsSecondAttempt(true);

      alert("😈 Sorry, now fill it again EXACTLY the same if you remember.");
    } else {
      // Second attempt → compare
      if (submittedData && isMatch(submittedData, formData)) {
        alert("✅ Correct! You actually remembered everything.");
      } else {
        alert("❌ Wrong! Data does not match. Rejected.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-2xl bg-[#111118] border border-[#2a2a40] rounded-2xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.08)]">
        <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">Additional Profile Details</h2>

        {isSecondAttempt && (
          <div
            className="mb-4 text-sm px-4 py-2 rounded-lg 
                      bg-yellow-500/10 border border-yellow-500/30 
                      text-yellow-300 text-center"
          >
            Re-enter EXACT same data as before or you fail.
          </div>
        )}

        {/* FORM FIELDS */}
        {Object.keys(formData).map((key) =>
          key === "bio" ? (
            <textarea
              key={key}
              name={key}
              placeholder={key}
              value={formData[key as keyof typeof formData]}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 rounded-lg 
                     bg-[#0f0f16] border border-[#2a2a40] 
                     focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                     transition resize-none"
              rows={4}
            />
          ) : key === "experience" || key === "preferredWork" || key === "workMode" || key === "relocation" ? (
            <select
              key={key}
              name={key}
              value={formData[key as keyof typeof formData]}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 rounded-lg 
                     bg-[#0f0f16] border border-[#2a2a40] 
                     focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                     text-gray-300 transition"
            >
              <option value="" className="bg-[#111118]">
                Select {key}
              </option>
              <option className="bg-[#111118]">Option 1</option>
              <option className="bg-[#111118]">Option 2</option>
              <option className="bg-[#111118]">Option 3</option>
            </select>
          ) : (
            <input
              key={key}
              name={key}
              placeholder={key}
              value={formData[key as keyof typeof formData]}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 rounded-lg 
                     bg-[#0f0f16] border border-[#2a2a40] 
                     focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 
                     transition"
            />
          ),
        )}

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="w-full mt-2 px-4 py-2 rounded-lg 
                 bg-cyan-500/20 text-cyan-400 
                 border border-cyan-500/30 
                 hover:bg-cyan-500/30 transition"
        >
          {isSecondAttempt ? "Verify Data" : "Save Details"}
        </button>
      </div>
    </div>
  );
}
