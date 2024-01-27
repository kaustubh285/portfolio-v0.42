import Chronicle from "@/components/Chroniclecomponents";
import Navbar from "@/components/Navbarcomponents";
import React from "react";
import resumeData from "../../lib/resumeData.json";
import Footer from "@/components/Footercomponents";

const Page = () => {
  const { bio, education, experience, other, projects, chronicles }: resume =
    resumeData;
  return (
    <div className="flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden">
      <div className="w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#18181b] z-99"></div>

      <div className="absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll">
        <div className="w-full md:w-5/6">
          <Navbar />
        </div>

        <div className=" w-full md:w-5/6 my-10">
          <h2 className="text-black dark:text-white text-3xl font-semibold">{`A bit apart from work`}</h2>
          <h3 className="mt-8 text-md dark:text-zinc-400">
            Dive into the heart of my coding narrative, where each line of code
            holds a story, from LeetCode challenges to project tales, life
            hacks, and the soundtrack of my coding journey.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            {chronicles.map((chronicle, key) => (
              <Chronicle chronicle={chronicle} key={key} />
            ))}
          </div>
        </div>
        <footer className="mb-12 w-full pt-3 md:px-20  ">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Page;
