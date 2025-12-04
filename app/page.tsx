"use client";
import React, { useState } from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { CiSun } from "react-icons/ci";
import SearchBar from "./components/SearchBar";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import Footer from "./components/Footer";

const Page = () => {
  const [togel, setTogel] = useState<boolean>(false);
  return (
    <div className="bg-[#102222] w-full min-h-screen overflow-x-hidden relative">

      <header>
        <div className="flex items-center justify-between p-4">
          <div className="icon bg-[#009468ad] p-2 rounded-full">
            <FaRegFileAlt className="text-[#00ff95] text-xl " />
          </div>
          <h1 className="text-xl font-bold text-white">Notes</h1>
          <div className="icon p-2">
            <CiSun className="text-2xl" />
          </div>
        </div>
      </header>

      <SearchBar />
      <TaskList />
    

      {togel && <AddTaskModal onClose={() => setTogel(false)} />}

      {/* Floating Add Button */}
      <button
        onClick={() => {
          setTogel(!togel);
          console.log("clicked", togel);
        }}
        className="
    fixed 
    bottom-8 
    right-6 
    bg-[#00ff95]
    w-16
    h-16 
    flex 
    items-center 
    justify-center
    rounded-full 
    shadow-xl 
    text-5xl 
    font-extralight
    text-white
    cursor-pointer
    hover:rotate-180 transition-all 
  "
      >
        +
      </button>

      <Footer />
    </div>
  );
};

export default Page;
