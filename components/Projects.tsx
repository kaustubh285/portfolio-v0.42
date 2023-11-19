import { url } from "inspector";
import Image from "next/image";
import React from "react";

type Props = {
  projects: project[];
};

const Projects = ({ projects }: Props) => {
  function getRndInteger(min: number, max: number) {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  //   projects.map((project, key) => console.log(project.image));
  //   className={`bg-[url('/projects/${project.image}')]`}
  return (
    <>
      <div className='hidden md:flex justify-between cursor-pointer space-x-4 w-full my-11 project-row px-5'>
        {projects.map((project, key) => (
          <>
            {project.cover === "" ? (
              <></>
            ) : (
              <div key={key}>
                <Image
                  src={`/projects-cover/${project.cover}`}
                  alt={project.title}
                  width={500}
                  height={200}
                  className={` project-block shadow-2xl dark:shadow-none rounded-md hover:brightness-75`}
                />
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
                <Image
                  src={`/projects-cover/${project.cover}`}
                  alt={project.title}
                  width={200}
                  height={200}
                  className={` project-block shadow-2xl dark:shadow-none h-full object-contain rounded-md`}
                />
              </div>
            )}
          </>
        ))}
      </div>
    </>
  );
};

export default Projects;
