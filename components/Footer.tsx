import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <>
      <div className="w-full  my-5 flex justify-center items-center">
        <hr className="w-full border-zinc-400" />
      </div>
      <div className="flex-col space-y-5 md:space-y-2 md:flex-row flex justify-between items-center dark:text-white">
        {/*<div className="flex space-x-3 items-center justify-around">
          <Link
            href="/projects"
            className="hover:text-[#16b8a5] cursor-pointer"
          >
            Projects
          </Link>
          <Link
            href="/timeline"
            className="hover:text-[#16b8a5] cursor-pointer"
          >
            Employment & Education
          </Link>
          <Link
            href="/chronicles"
            className="hover:text-[#16b8a5] cursor-pointer"
          >
            Coding Chronicles
          </Link>
        </div>*/}

        <div>©{new Date().getFullYear()} Kaustubh Deshpande</div>
        <div className="mt-6 flex items-center space-x-3 text-xs opacity-60 font-mono">
          <span>Powered by improbability drive v0.42</span>
        </div>
      </div>
    </>
  );
};

export default Footer;
