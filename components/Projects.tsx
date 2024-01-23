"use client";
import { url } from "inspector";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

type Props = {
  projects: project[];
};

const Projects = ({ projects }: Props) => {
  const router = useRouter();
  return (
    <>
      <div className='hidden md:flex justify-between cursor-pointer space-x-4 w-full my-11 project-row px-5'>
        {projects.map((project, key) => (
          <>
            {project.cover === "" ? (
              <></>
            ) : (
              <div key={key} className='cursor-pointer'>
                <Link key={key} href={project.url} target='_blank'>
                  <Image
                    src={`/projects-cover/${project.cover}`}
                    alt={project.title}
                    width={500}
                    height={200}
                    className={` project-block shadow-2xl dark:shadow-none rounded-md hover:brightness-75`}
                  />
                </Link>
              </div>
            )}
          </>
        ))}
      </div>

      <div className='md:hidden flex justify-center items-center cursor-pointer space-x-4 w-full h-4/6 my-11 project-row '>
        {projects.slice(0, 4).map((project, key) => (
          <>
            {project.cover === "" ? (
              <></>
            ) : (
              <div key={key}>
                <Link key={key} href={project.url} target='_blank'>
                  <Image
                    src={`/projects-cover/${project.cover}`}
                    alt={project.title}
                    width={200}
                    height={200}
                    className={` project-block shadow-2xl dark:shadow-none h-full object-contain rounded-md`}
                  />
                </Link>
              </div>
            )}
          </>
        ))}
      </div>
    </>
  );
};

export default Projects;
