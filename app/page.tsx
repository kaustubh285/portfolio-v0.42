import Intro from "@/components/Introcomponents";
import Navbar from "@/components/Navbarcomponents";
import Image from "next/image";
import resumeData from "../lib/resumeData.json";
import { useEffect, useState } from "react";
import Projects from "@/components/Projectscomponents";
import Work from "@/components/Workcomponents";
import Footer from "@/components/Footercomponents";
import GuideFrame from "@/utils/GuideFramecomponents";

export default function Home() {
	const {
		bio,
		education,
		experience,
		timeline,
		other,
		projects,
		chronicles,
	}: resume = resumeData;

	// console.log(bio, education, experience, projects);
	return (
		<div className='flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden'>
			<div className='w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#3da8ff33] border-[#3da8ffD1] md:border-r-4 md:border-l-4 z-99'></div>

			<div className='absolute w-full pt-3 h-screen px-7 md:px-14  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll'>
				<div className='w-full md:w-5/6'>
					<Navbar />
					<Intro bio={bio} />
				</div>
				<div className='w-screen px-1'>
					<Projects projects={projects} />
				</div>

				<div className='w-full md:w-5/6 md:flex justify-around items-start my-3 space-y-4 md:space-y-0 '>
					<Work experience={experience} category='work' />
					<Work experience={other} category='others' />
				</div>

				<footer className='mb-12 w-full pt-3 px-5 md:px-20  '>
					<Footer />
				</footer>
			</div>
		</div>

	);
}
