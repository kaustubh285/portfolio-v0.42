"use client";
import Intro from "@/components/Introcomponents";
import Navbar from "@/components/Navbarcomponents";
import Image from "next/image";
import resumeData from "../lib/resumeData.json";
import { useEffect, useState } from "react";
import Projects from "@/components/Projectscomponents";
import Work from "@/components/Workcomponents";
import Footer from "@/components/Footercomponents";

export default function Home() {
  const { bio, education, experience, other, projects }: resume = resumeData;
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
    <div className='flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden'>
      <div className='w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#18181b] z-99'></div>

      <div className='absolute w-full pt-3 h-screen px-7 md:px-14  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll'>
        <div className='w-full md:w-5/6'>
          <Navbar toggleTheme={toggleTheme} theme={theme} />
          <Intro bio={bio} />
        </div>
        <div className='w-screen px-1'>
          <Projects projects={projects} />
        </div>

        <div className='w-full md:w-5/6 md:flex justify-around items-start my-3 space-y-4 md:space-y-0 '>
          <Work experience={experience} theme={theme} category='work' />
          <Work experience={other} theme={theme} category='others' />
        </div>

        <div className='w-full  my-5 flex justify-center items-center px-16'>
          <hr className='w-full border-zinc-400' />
        </div>

        <footer className='mb-16 w-full pt-3 px-5 md:px-20  '>
          <Footer />
        </footer>
      </div>
    </div>
  );
}
