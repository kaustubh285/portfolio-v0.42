import React from "react";
import Navbar from "@/components/Navbarcomponents";
import resumeData from "../../lib/resumeData.json";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footercomponents";

const page = () => {
  const { bio, education, experience, other, projects }: resume = resumeData;

  return (
    <div className="flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden">
      <div className="w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#18181b] z-99"></div>

      <div className="absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll">
        <div className="w-full md:w-5/6">
          <Navbar />
        </div>
        <div className="w-full md:w-5/6 my-10">
          <h2 className="text-black dark:text-white text-3xl  font-semibold">{`Some things I've built`}</h2>
          <h3 className="mt-8 text-md dark:text-zinc-400">
            Dive into the heart of my coding narrative, where each line of code
            holds a story, from LeetCode challenges to project tales, life
            hacks, and the soundtrack of my coding journey.
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 gap-y-6">
            {projects.map((project, key) => (
              <div
                className="group cursor-pointer dark:text-white hover:bg-[#ECEFF4] dark:hover:bg-[#252529] p-3 rounded-lg group-hover:cursor-pointer"
                key={key}
              >
                <Link
                  href={project.url ? project.url : "#"}
                  target="_blank"
                  className="flex flex-col justify-center space-y-4 items-start w-full "
                >
                  <Image
                    src={`/projects/${project.image}`}
                    alt={project.title}
                    width={155}
                    height={155}
                    className={`shadow-2xl dark:shadow-none object-cover bg-black w-full max-h-44 object-top`}
                  />
                  <div className="flex flex-1 flex-col space-y-2">
                    <p className="text-md font-semibold group-hover:text-[#ffffff] group-hover:font-bold">
                      {project.title}
                    </p>
                    <p className="text-sm">{project.description}</p>
                    <div className="group-hover:text-[#16b8a5] text-xs text-zinc-400">
                      {project.url}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <footer className="mb-12 w-full pt-3 px-5 md:px-20  ">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default page;
