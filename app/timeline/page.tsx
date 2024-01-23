"use client";
import React from "react";
import { timeline } from "../../lib/resumeData.json";
import Navbar from "@/components/Navbarcomponents";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const completeTimeline: timeline[] = timeline;
  // console.log(completeTimeline);

  return (
    <div className='flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden'>
      <div className='w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#18181b] z-99'></div>

      <div className='absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll'>
        <div className='w-full md:w-5/6'>
          <Navbar />
        </div>
        <div className='w-full md:w-5/6 my-10'>
          <h2 className='text-black dark:text-white text-3xl font-semibold'>{`A simple timeline of things`}</h2>
          <h3 className='mt-8 text-md dark:text-zinc-400'>
            Dive into the heart of my coding narrative, where each line of code
            holds a story, from LeetCode challenges to project tales, life
            hacks, and the soundtrack of my coding journey.
          </h3>
          <ol className='relative border-l border-gray-200 dark:border-gray-700'>
            {/* reference - https://tailwindcomponents.com/component/tailwind-css-timeline */}

            {completeTimeline.map((time, key) => (
              <li
                className='my-10 ml-4 group cursor-pointer dark:hover:dark:bg-[#252529] p-2 rounded-md hover:bg-[#ECEFF4]'
                key={key}
                onClick={() => window.open(time.url, "_blank")}>
                <div className='absolute w-3 h-3 bg-gray-200 rounded-full -left-1.5 border border-white dark:border-gray-900 dark:bg-gray-700 '></div>
                <time className='mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500'>
                  {time.years}
                </time>
                <h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
                  {time.organisation}
                </h3>
                <h6 className='text-sm font-semibold text-gray-900 dark:text-white'>
                  {time.title}
                </h6>
                <p className=' text-xs font-normal text-gray-500 dark:text-gray-400 group-hover:text-[#16b8a5]'>
                  {time.url}
                </p>
                <p className='text-base font-normal text-gray-500 dark:text-gray-400'>
                  {time.description}
                </p>
              </li>
            ))}
          </ol>
        </div>{" "}
      </div>
    </div>
  );
};

export default Page;
