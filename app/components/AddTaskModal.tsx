"use client";

import React, { useEffect, useState } from "react";
import { Task } from "../type/d";
import { toast, Toaster } from "react-hot-toast"; 

type AddTaskModalProps = {
  onClose: () => void;
  onSave?: (task: Task) => void; 
};

const AddTaskModal: React.FC<AddTaskModalProps> = ({ onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [data, setData] = useState<Task[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(data));
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      body,
      createdAt: new Date().toISOString(),
    };

    setData((prev) => [...prev, newTask]);

  
    if (onSave) onSave(newTask);

    toast.success("Note saved successfully!");

    setTitle("");
    setBody("");

    onClose();
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <div
        onClick={onClose}
        className="
      bg-[#10222296]
        fixed inset-0 
        flex items-center justify-center 
        z-50
        transition-all
      "
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="
          w-[420px] 
          bg-[#1c1c1f] 
          rounded-2xl p-5 
          shadow-xl border border-gray-700
          animate-[fadeZoom_0.25s_ease-out]
        "
        >
          <h2 className="text-center text-xl text-white mb-4 font-semibold">
            Add Note
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-gray-400">Title</label>
              <input
                required
                placeholder="Enter note title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl p-2.5 bg-[#2a2d33] text-white outline-none border border-gray-600"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-400">Body</label>
              <textarea
                required
                placeholder="Start writing your note here..."
                rows={6}
                value={body}
                onChange={(e) => {
                  if (e.target.value.length <= 1000) {
                    setBody(e.target.value);
                  }
                }}
                className="tracking-wide w-full rounded-xl p-3 bg-[#2a2d33] text-white outline-none border border-gray-600 resize-none"
              ></textarea>

              <div className="text-right text-gray-500 text-sm">
                {body.length}/1000
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 mt-2">
              <button
                type="button"
                onClick={onClose}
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
    </>
  );
};

export default AddTaskModal;
