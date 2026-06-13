"use client";
import React from "react";
import resumeData from "../../lib/resumeData.json";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";

const Page = () => {
	const router = useRouter();
	const resumeDat: resume = resumeData;
	// const timeline: timeline[] = resumeDat.timeline;
	const completeTimeline: timeline[] = resumeDat.timeline;
	// console.log(completeTimeline);

	return (
		<div className='flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden'>
			<div className='w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white  dark:bg-[#3da8ff33] border-[#3da8ffD1] md:border-r-4 md:border-l-4 z-99'></div>

			<div className='absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll'>
				<div className='w-full md:w-5/6'>
					<Navbar />
				</div>
				<div className='w-full md:w-5/6 my-10'>
					<h2 className='text-black dark:text-white text-3xl font-semibold'>{`A simple timeline of things`}</h2>
					<h3 className='mt-8 text-md dark:text-zinc-400'></h3>
					<ol className='relative border-l border-gray-200 dark:border-gray-700'>
						{/* reference - https://tailwindcomponents.com/component/tailwind-css-timeline */}

						{completeTimeline.map((time, key) => (
							<li
								className='my-10 ml-4 group cursor-pointer dark:hover:dark:bg-[#3da8ff3d] p-2 rounded-md hover:bg-[#ECEFF4]'
								key={key}
								onClick={() => window.open(time.url, "_blank")}>
								<div className='absolute w-3 h-3 bg-gray-200 rounded-full -left-1.5 border border-white dark:border-sky-900 dark:bg-sky-700 '></div>
								<time className='mb-1 text-sm font-normal leading-none text-sky-400 dark:text-sky-500'>
									{time.years}
								</time>
								<h3 className='text-lg font-semibold text-gray-900 dark:text-white'>
									{time.organisation}
								</h3>
								<h6 className='text-sm font-semibold text-gray-900 dark:text-white'>
									{time.title}
								</h6>
								<p className=' text-xs font-normal text-gray-500 dark:text-gray-400 group-hover:text-[#3da8ff]'>
									{time.url}
								</p>
								<p className='text-base font-normal text-gray-500 dark:text-gray-400'>
									{time.description}
								</p>
							</li>
						))}
					</ol>
				</div>
				<footer className='mb-12 w-full pt-3 px-5 md:px-20'>
					<Footer />
				</footer>
			</div>
		</div>
	);
};

export default Page;
