"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
	projects: project[];
};

const CoverTile = ({
	project,
	width,
}: {
	project: project;
	width: number;
}) => {
	const image = (
		<Image
			src={`/projects-cover/${project.cover}`}
			alt={project.title}
			width={width}
			height={200}
			className={` project-block shadow-2xl dark:shadow-none rounded-md hover:brightness-75`}
		/>
	);
	return (
		<div className='cursor-pointer'>
			{project.url === "" ? (
				image
			) : (
				<Link href={project.url} target='_blank'>
					{image}
				</Link>
			)}
			<p className='mt-2 text-center text-xs text-zinc-400'>{project.title}</p>
		</div>
	);
};

const Projects = ({ projects }: Props) => {
	const withCovers = projects.filter((project) => project.cover !== "");
	return (
		<>
			<div className='hidden md:flex justify-between cursor-pointer space-x-4 w-full my-11 project-row px-5'>
				{withCovers.map((project) => (
					<CoverTile project={project} width={500} key={project.title} />
				))}
			</div>

			<div className='md:hidden flex justify-center items-center cursor-pointer space-x-4 w-full h-4/6 my-11 project-row '>
				{withCovers.slice(0, 4).map((project) => (
					<CoverTile project={project} width={200} key={project.title} />
				))}
			</div>
		</>
	);
};

export default Projects;
