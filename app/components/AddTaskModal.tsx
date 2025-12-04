"use client";

import React, { useState } from "react";

type AddTaskModalProps = {
  onClose: () => void;
};

const AddTaskModal: React.FC<AddTaskModalProps> = ({ onClose }) => {
  const [title, setTitle] = useState("Meeting Recap");
  const [body, setBody] = useState(
    "Discussed Q3 results and planning for the next quarter's roadmap. Key takeaways include focusing on user retention and improving the onboarding flow."
  );

  return (
    <div
      onClick={onClose} // Click outside closes the modal
      className="
      bg-[#10222296]
        fixed inset-0 
        flex items-center justify-center 
        z-50
        transition-all
      "
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()} // Prevent closing on modal click
        className="
          w-[420px] 
          bg-[#1c1c1f] 
          rounded-2xl p-5 
          shadow-xl border border-gray-700
          animate-[fadeZoom_0.25s_ease-out]  /* Smooth animation */
        "
      >
        {/* Heading */}
        <h2 className="text-center text-xl text-white mb-4 font-semibold">
          Edit Note
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400">Title</label>
            <input
              placeholder="Enter note title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl p-2.5 bg-[#2a2d33] text-white outline-none border border-gray-600"
            />
          </div>

          {/* Body */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400">Body</label>
            <textarea
              placeholder="Start writing your note here..."
              rows="6"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="tracking-wide w-full rounded-xl p-3 bg-[#2a2d33] text-white outline-none border border-gray-600 resize-none"
            ></textarea>

            {/* Character Count */}
            <div className="text-right text-gray-500 text-sm">
              {body.length}/1000
            </div>
          </div>

          {/* Last Saved */}
          <p className="text-center text-gray-500 text-xs">
            Last saved: 2 min ago
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-3.5 mt-2">
            <button
              type="button"
              onClick={onClose} // Cancel closes modal
              className="px-18 py-3.5 rounded-xl bg-[#2e3340] text-white hover:bg-[#3b4150] transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-18 py-3.5 rounded-xl bg-[#00e28f] text-black font-semibold hover:bg-[#05f39b] transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>

      {/* 🔥 Animation Keyframes */}
      <style>
        {`
          @keyframes fadeZoom {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>
    </div>
  );
};

export default AddTaskModal;
