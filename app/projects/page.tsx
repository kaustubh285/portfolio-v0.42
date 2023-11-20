import React from "react";

import Navbar from "@/components/Navbarcomponents";
import resumeData from "../../lib/resumeData.json";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footercomponents";

const page = () => {
  const { bio, education, experience, other, projects }: resume = resumeData;

  return (
    <div className='flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden'>
      <div className='w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#18181b] z-99'></div>

      <div className='absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll'>
        <div className='w-full md:w-5/6'>
          <Navbar />
        </div>
        <div className='w-full md:w-5/6 my-10'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {projects.map((project, key) => (
              <div
                className=' cursor-pointer  dark:text-white hover:bg-[#ECEFF4] dark:hover:bg-[#252529] p-3 rounded-md'
                key={key}>
                <Link
                  href={project.url ? project.url : "#"}
                  className='flex justify-center space-x-4 items-center '>
                  <Image
                    src={`/projects/${project.image}`}
                    alt={project.title}
                    width={80}
                    height={50}
                    className={`shadow-2xl dark:shadow-none object-contain rounded-md`}
                  />
                  <div className='flex flex-col space-y-2'>
                    <p className='text-md font-semibold'>{project.title}</p>
                    <p className='text-sm'>{project.description}</p>
                    <div className=' text-xs text-zinc-400'>{project.url}</div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <footer className='mb-12 w-full pt-3 px-5 md:px-20  '>
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default page;
