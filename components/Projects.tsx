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
    <div className='bg-red-300 flex'>
      {projects.map((project, key) => {
        let backgroundStyle = {
          backgroundImage: `url(${project.image})`,
        };
        return (
          <div key={key} className='relative'>
            <Image
              src={`/projects/${project.image}`}
              alt={project.title}
              width={100}
              height={100}
              className='absolute top-0 left-0 right-0 bottom-0'
            />
            <p>{project.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Projects;
