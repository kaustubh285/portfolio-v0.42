"use client";
import Intro from "@/components/Introcomponents";
import Navbar from "@/components/Navbarcomponents";
import Image from "next/image";
import resumeData from "../lib/resumeData.json";
import { useEffect, useState } from "react";

export default function Home() {
  const { bio, education, experience, projects }: resume = resumeData;
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };
  // green 22, 184, 166

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // console.log(bio, education, experience, projects);
  return (
    <div className='flex h-full justify-center text-black bg-[#ECEFF4] dark:bg-black'>
      <div className='w-5/6 pt-3 h-screen px-14 bg-white dark:bg-[#18181b]'>
        <Navbar toggleTheme={toggleTheme} theme={theme} />

        <Intro bio={bio} />
      </div>
    </div>
  );
}
