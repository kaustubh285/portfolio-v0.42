import React from "react";
import Navbar from "@/components/Navbar";
import resumeData from "../../lib/resumeData.json";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

const ProjectImage = ({ project }: { project: project }) => {
  if (project.image === "in-progress") {
    return (
      <div className="relative w-full h-44 max-h-44 flex items-center justify-center rounded-md bg-gradient-to-br from-[#0b1e34] via-[#112b45] to-[#0b1e34] border border-[#3da8ff55] overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#3da8ff22,#000)] "></div>
        <div className="relative z-10 flex flex-col items-center px-4 text-center space-y-2">
          <p className="text-[10px] tracking-[0.2em] font-mono text-[#3da8ff]">
            PROJECT STATUS
          </p>
          <h4 className="text-sm font-semibold text-white">
            Development In Progress
          </h4>
          <p className="text-[10px] text-zinc-400">Please check back soon.</p>
          <span className="text-[9px] font-bold text-[#16b8a5]">
            DON&apos;T PANIC
          </span>
        </div>
      </div>
    );
  }
  return (
    <Image
      src={`/projects/${project.image}`}
      alt={project.title}
      width={155}
      height={155}
      className={`shadow-2xl dark:shadow-none object-cover bg-black w-full max-h-44 object-top`}
    />
  );
};

const ProjectCard = ({ project }: { project: project }) => {
  const body = (
    <>
      <ProjectImage project={project} />
      <div className="flex flex-1 flex-col space-y-2">
        <p className="text-md font-semibold group-hover:text-[#ffffff] group-hover:font-bold">
          {project.title}
        </p>
        <p className="text-sm text-justify">{project.description}</p>
        <div className="group-hover:text-[#16b8a5] text-xs text-zinc-400">
          {project.url === "" ? "No public link yet" : project.url}
        </div>
      </div>
    </>
  );

  return (
    <div className="group cursor-pointer dark:text-white hover:bg-[#ECEFF4] dark:hover:bg-[#3da8ff3d] p-3 rounded-lg">
      {project.url === "" ? (
        <div className="flex flex-col justify-center space-y-4 items-start w-full cursor-default">
          {body}
        </div>
      ) : (
        <Link
          href={project.url}
          target="_blank"
          className="flex flex-col justify-center space-y-4 items-start w-full "
        >
          {body}
        </Link>
      )}
    </div>
  );
};

const page = () => {
  const resumeDat: resume = resumeData as resume;
  const projects: project[] = resumeDat.projects;
  const featured = projects.filter((project) => project.tier === "featured");
  const more = projects.filter((project) => project.tier === "more");
  const early = projects.filter((project) => project.tier === "early");

  return (
    <div className="flex h-fit min-h-screen justify-center text-black bg-[#ECEFF4] dark:bg-black overflow-hidden">
      <div className="w-full md:w-5/6 pt-3 min-h-screen px-7 md:px-14 bg-white dark:bg-[#3da8ff33] border-[#3da8ffD1] md:border-r-4 md:border-l-4 z-99"></div>

      <div className="absolute w-full pt-3 h-screen px-7 md:px-14 py-6  z-2 flex flex-col items-center overflow-x-hidden overflow-y-scroll">
        <div className="w-full md:w-5/6">
          <Navbar />
        </div>
        <div className="w-full md:w-5/6 my-10 mt-13">
          <h2 className="text-black dark:text-white text-3xl  font-semibold">{`Some Things I've Built  (Mostly Harmless)`}</h2>
          <h3 className="mt-3 text-md dark:text-zinc-400">
            {"It ain’t much, but it’s honest work."}
          </h3>

          <h3 className="mt-10 text-xl font-semibold text-black dark:text-white">
            Featured
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 gap-y-6">
            {featured.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div>

          <h3 className="mt-12 text-xl font-semibold text-black dark:text-white">
            More projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 gap-y-6">
            {more.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div>

          <h3 className="mt-12 text-xl font-semibold text-black dark:text-white">
            Early learning projects
          </h3>
          <p className="mt-2 text-sm dark:text-zinc-400">
            Where it all started UI clones built while learning React.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            {early.map((project) =>
              project.url === "" ? (
                <span
                  key={project.title}
                  className="px-3 py-1.5 rounded-full border border-[#3da8ff55] text-sm text-zinc-500 cursor-default"
                >
                  {project.title}
                </span>
              ) : (
                <Link
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  className="px-3 py-1.5 rounded-full border border-[#3da8ff55] text-sm dark:text-zinc-300 hover:bg-[#3da8ff3d] hover:text-white transition-colors"
                >
                  {project.title}
                </Link>
              ),
            )}
          </div>
        </div>
        <footer className="mb-12 w-full pt-3 px-5 md:px-20  ">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default page;
