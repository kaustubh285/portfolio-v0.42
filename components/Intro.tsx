import GuideHint from "@/utils/GuideQuotes";
import Image from "next/image";
import Link from "next/link";
import React from "react";


type Props = {
	bio: bio;
};

const Intro = ({ bio }: Props) => {
	return (
		<div className='flex'>
			<div className='text-black dark:text-white flex py-3 pt-9 flex-col justify-start space-y-8 md:space-y-9 w-full'>
				{/* Image */}
				<div className='flex flex-col md:flex-row items-center md:items-center md:space-x-6 space-y-6 md:space-y-0 mb-3'>
					<Image
						src='/Kaustubh.jpeg'
						width={500}
						height={500}
						alt='Kaustubh – Mostly Harmless'
						className='rounded-full h-36 w-36 hover:scale-110 duration-300'
						style={{ objectFit: "cover" }}
						priority
					/>
					<div className='flex flex-col space-y-4'>
						<p className='text-3xl font-bold'>
							{`Hi! I'm ${bio.firstname}.`} <br />
							{bio.description_2}{bio.description_4}
						</p>
						<div className='flex space-x-1 items-center justify-start'>
							{bio.social.map(({ socialName, url }, key) => (
								<Link
									href={url}
									key={key}
									className='flex items-center justify-center flex-col space-y-2 p-2 hover:shadow-sm'
									aria-label={`Visit my ${socialName} profile`}>
									{socialName === "github" ? (
										<Image
											src='https://img.icons8.com/ios11/512/FFFFFF/github.png'
											alt='GitHub profile'
											width={25}
											height={25}
											className='dark:hover:scale-125 transition-transform duration-300'
										/>
									) : (
										<Image
											src='/icons/linkedin.png'
											alt='LinkedIn profile'
											width={25}
											height={25}
											className='dark:hover:scale-125 transition-transform duration-300'
										/>
									)}
								</Link>
							))}
						</div>
					</div>
				</div>

				<div className='text-lg w-full md:w-12/12 text-[#ffffffb5]'>
					A software development engineer @{" "}
					<Link
						className='grad-link desc-link'
						href='https://www.nilacares.com/'
						target='_blank'>
						Nilacares
					</Link>{" "}
					helping build cross-border elder care. <u>Happy to collaborate in computer vision, robotics, healthcare, or any interesting and challenging project during my free time.</u>
				</div>

				<div className='text-lg w-full md:w-9/12 text-[#ffffffb5] pt-3'>
					{`Have previously worked at healthcare, fintech and e-commerce companies in the UK & India. Contributed to a PhD study on Socially aware Robot Navigation.`}{" "}
					{`Completed my MSc in Advanced Computer Science from `}
					<Link
						className='grad-link desc-link'
						href='https://www.cardiff.ac.uk/'
						target='_blank'>
						Cardiff University
					</Link>
					, ex-Software Development Engineer @{" "}
					<Link
						className='grad-link desc-link'
						href='https://www.dozee.health/'
						target='_blank'>
						Dozee
					</Link>
					.
					<span className='block mt-3 mono-accent text-sm subtle-quote'>
						(Trying my best not to build Marvin)
					</span>
				</div>

				<div className='text-lg w-full md:w-9/12 text-[#ffffffb5]'>
					{bio.description_3}
				</div>

				<div className='text-md font-normal'>
					<p>
						Feel free to reach out to me if you want to help build something, or got a crazy idea.<br /> Email:{" "}
						<Link className='desc-link grad-link' href={`mailto:${bio.email}`}>
							{bio.email}
						</Link>
					</p>
				</div>

				<GuideHint />
			</div>
		</div >
	);
};

export default Intro;
