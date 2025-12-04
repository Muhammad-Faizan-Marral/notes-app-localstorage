"use client";

import React from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";

const TaskList = () => {
  return (
    <div className="w-full bg-[#102222] p-4 flex flex-col items-center">
      <div className="w-full bg-[#323d3d63] p-4 flex flex-col gap-4 rounded-lg">

        {/* Title & Delete */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-white hover:text-blue-500 cursor-pointer transition-all">Meeting Recap</h1>

          <MdOutlineDeleteOutline
            className="text-2xl text-white cursor-pointer hover:text-red-400 transition-colors"
          />
        </div>

        {/* Description */}
        <p className="text-gray-400 tracking-wide leading-relaxed">
          Discussed Q3 roadmap and new feature prioritization. Key takeaways
          include aligning on the new design system and setting tentative
          launch dates for the upcoming user dashboard.
        </p>

        {/* Time */}
        <span className="text-gray-500 text-sm">2 hours ago</span>

      </div>
    </div>
  );
};

export default TaskList;
