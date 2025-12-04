"use client";

import React, { useState, useEffect } from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { CiSun } from "react-icons/ci";
import { BsMoon } from "react-icons/bs"; // Moon icon

import SearchBar from "./components/SearchBar";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import Footer from "./components/Footer";
import { Task } from "./type/d";

const Page = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [togel, setTogel] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(tasks);


  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(tasks));
    setFilteredTasks(tasks);
  }, [tasks]);


  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Handle search with debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      if (!searchQuery) {
        setFilteredTasks(tasks);
      } else {
        const query = searchQuery.toLowerCase();
        setFilteredTasks(
          tasks.filter(
            (task) =>
              task.title.toLowerCase().includes(query) ||
              task.body.toLowerCase().includes(query)
          )
        );
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchQuery, tasks]);

  const handleAddTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };


  const bgColor = theme === "dark" ? "bg-[#102222]" : "bg-[#e4e3e3e3]";
  const textColor = theme === "dark" ? "text-white" : "text-black";

  return (
    <div
      className={`${bgColor} ${textColor} w-full min-h-screen overflow-x-hidden relative transition-colors duration-300`}
    >
      <header className="flex items-center justify-between p-4 ">
        <div className={`icon bg-[#009468ad] p-2 rounded-full`}>
          <FaRegFileAlt className={`text-[#00ff95] text-xl`} />
        </div>
        <h1 className={`text-xl font-bold ${textColor}`}>Notes</h1>
        <div className="icon p-2 cursor-pointer" onClick={toggleTheme}>
          {theme === "dark" ? (
            <CiSun className="text-2xl" />
          ) : (
            <BsMoon className="text-2xl" />
          )}
        </div>
      </header>

      <SearchBar query={searchQuery} setQuery={setSearchQuery} theme={theme} />
      <TaskList notes={filteredTasks} onDelete={handleDeleteTask}   theme={theme} />

      {togel && (
        <AddTaskModal onClose={() => setTogel(false)} onSave={handleAddTask} />
      )}

      <button
        onClick={() => setTogel(!togel)}
        className="fixed bottom-8 right-6 bg-[#00ff95] w-16 h-16 flex items-center justify-center rounded-full shadow-xl text-5xl font-extralight text-white cursor-pointer hover:rotate-180 transition-all"
      >
        +
      </button>

      <Footer />
    </div>
  );
};

export default Page;
