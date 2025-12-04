"use client";

import React from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { Task } from "../type/d";
import { toast, Toaster } from "react-hot-toast";

type TaskListProps = {
  notes: Task[];
  onDelete: (id: string) => void;
  theme:string
};

const TaskList: React.FC<TaskListProps> = ({ notes, onDelete,theme }) => {
  const timeAgo = (isoDate: string) => {
    const now = new Date();
    const past = new Date(isoDate);
    const diff = Math.floor((now.getTime() - past.getTime()) / 1000);
    if (diff < 60) return `${diff} seconds ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div className={` ${theme} w-full  p-4 flex flex-col items-center `}>
        {notes.length === 0 && <p className="text-gray-400 mt-10 text-center">No notes yet.</p>}

        {notes.map((item) => (
          <div
            key={item.id}
            className="w-full bg-[#323d3d63] p-4 flex flex-col gap-4 rounded-lg mt-3"
          >
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-white hover:text-blue-500 cursor-pointer transition-all">
                {item.title}
              </h1>
              <MdOutlineDeleteOutline
                onClick={() => {
                  onDelete(item.id);
                  toast.success("Note deleted!");
                }}
                className="text-2xl text-white cursor-pointer hover:text-red-400 transition-colors"
              />
            </div>
            <p className="text-gray-400 tracking-wide leading-relaxed">{item.body}</p>
            <span className="text-gray-500 text-sm">{timeAgo(item.createdAt)}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default TaskList;
