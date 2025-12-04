"use client";

import { useState } from "react";
import AddTaskModal from "../components/AddTaskModal";

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a1628] via-[#102222] to-[#0d1b1b] flex items-center justify-center p-4">
      <div className="flex flex-col items-center justify-center max-w-md text-center">
        {/* Icon with gradient background */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-[#00e28f]/10 blur-2xl rounded-full"></div>
          <div className="relative bg-linear-to-br from-[#1a2f3f] to-[#152828] p-6 rounded-2xl border border-[#00e28f]/20 shadow-xl">
            <svg
              className="w-16 h-16 text-[#00e28f]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-white text-3xl font-bold mb-3 tracking-tight">
          No notes yet
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-10 max-w-xs leading-relaxed">
          Create your first note to start organizing your thoughts and ideas.
        </p>

        {/* Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="group cursor-pointer relative bg-[#00e28f] text-[#0a1628] font-semibold px-24 py-4.5 rounded-xl hover:bg-[#00f59d] transition-all duration-300 shadow-lg hover:shadow-[#00e28f]/50 hover:scale-105 "
        >
          <span className="relative z-10 ">Create Your First Note</span>
          <div className="absolute inset-0 rounded-xl bg-linear-to-r from-[#00e28f] to-[#00f5a0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
        {isModalOpen && <AddTaskModal onClose={() => setIsModalOpen(false)} />}
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-[#00e28f]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#00e28f]/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
