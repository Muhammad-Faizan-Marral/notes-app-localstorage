"use client";

import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { useState } from "react";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  return (
    <div>
         <div className="w-full bg-[#102222] p-3.5">
        <div className="w-full flex items-center gap-2 bg-[#323d3d63] rounded-3xl px-4 py-3.5">
          {/* Search Icon */}
          <IoIosSearch className="text-white opacity-70" size={20} />

          {/* Input Field */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            className="
            w-full 
            bg-transparent 
            text-white 
            placeholder-white/50 
            outline-none 
            focus:outline-none 
            border-none
          "
          />
        </div>
      </div>

    </div>
  )
}

export default SearchBar