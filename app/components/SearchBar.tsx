"use client";

import React from 'react';
import { IoIosSearch } from "react-icons/io";

type SearchBarProps = {
  query: string;
  setQuery: (q: string) => void;
  theme:string
};

const SearchBar: React.FC<SearchBarProps> = ({ query, setQuery, theme }) => {
  return (
    <div className={`${theme}  w-full p-3.5`}>
      <div className="w-full flex items-center gap-2 bg-[#323d3d63] rounded-3xl px-4 py-3.5">
        <IoIosSearch className="text-white opacity-70" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes..."
          className="w-full bg-transparent text-white placeholder-white/50 outline-none focus:outline-none border-none"
        />
      </div>
    </div>
  );
};

export default SearchBar;
