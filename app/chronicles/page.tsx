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
			{/* og grey - dark:bg-[#18181b]  */}
			<div className="w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#3da8ff33] border-[#3da8ffD1] md:border-r-4 md:border-l-4 z-99"></div>

			<div className="absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll">
				<div className="w-full md:w-5/6">
					<Navbar />
				</div>

				<div className=" w-full md:w-5/6 my-10">
					<h2 className="text-black dark:text-white text-3xl font-semibold mb-8">{`Enough about coding, here's a little more about me & my journey.`}</h2>
					{/*<h3 className="mt-8 text-md dark:text-zinc-400">
						{"Enough about coding, here's a little more about me & my journey."}
					</h3>*/}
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
