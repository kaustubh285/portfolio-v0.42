"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type Props = {
  experience: experience[];
  category: string;
};
const Work = ({ experience, category }: Props) => {
  let [theme, setTheme] = useState("dark");
  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light"
    );
  }, []);
  return (
    <div className='text-black dark:text-white border md:w-5/12 rounded-lg p-4 pt-0'>
      <div className='text-lg my-3 flex items-center justify-start space-x-2'>
        {category === "work" ? (
          <>
            <Image
              width='35'
              height='35'
              src='https://img.icons8.com/badges/48/bag-diagonal-view.png'
              alt='bag-diagonal-view'
            />

            <p>Work</p>
          </>
        ) : (
          <>
            <Image
              width='35'
              height='35'
              src={
                theme === "dark"
                  ? "https://img.icons8.com/pastel-glyph/64/ffffff/guitar--v2.png"
                  : "https://img.icons8.com/pastel-glyph/64/000000/guitar--v2.png"
              }
              alt='guitar--v2'
            />

            <p>Extra Curricular</p>
          </>
        )}
      </div>
      {experience.map(({ company, title, years, description, url }, key) => (
        <div key={key} className='flex justify-between mt-2'>
          <div className='flex justify-between w-full'>
            {/* <Image src={""} alt={""} height={30} width={30} /> */}
            <div className='flex flex-col justify-between flex-1 center w-full'>
              <Link href={url} className='text-md hover:text-[#16b8a5]'>
                {company}
              </Link>

              <div className='flex justify-between items-center w-full '>
                <p className='text-zinc-400 text-sm flex-1'>{title}</p>

                <div className='text-zinc-400 text-xs text-right'>
                  {years.includes("&&") ? (
                    <>
                      <p>{years.split(" && ")[0]}</p>{" "}
                      <p>{years.split(" && ")[1]}</p>
                    </>
                  ) : (
                    <p>{years}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Work;
