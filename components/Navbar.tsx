"use client";
import {
  ChevronDownIcon,
  HamburgerIcon,
  MoonIcon,
  SunIcon,
} from "@chakra-ui/icons";
import {
  Button,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

import { useEffect, useState } from "react";

const Navbar = () => {
  const router = useRouter();
  const currentPage = usePathname();
  console.log(currentPage);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };
  // green 22, 184, 166

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      localStorage.setItem("chakra-ui-color-mode", "light");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      localStorage.setItem("chakra-ui-color-mode", "light");
    }
  }, [theme]);

  console.log(theme);
  return (
    <>
      <div className=' hidden md:flex justify-between items-center'>
        <div className='pr-8'>
          {currentPage !== "/" && (
            <Link href={"/"} className=' cursor-pointer'>
              <Image
                src='/kaustubh.jpg'
                width={"25"}
                height={"25"}
                alt='profilePic'
                className='rounded-full h-16 w-16'
                objectFit='cover'
                style={{
                  objectFit: "cover",
                }}
              />
            </Link>
          )}
        </div>
        <div className='flex justify-between items-center space-x-8 px-7 py-3 rounded-full text-sm shadow-md dark:bg-[#252529] dark:text-white dark:border-lg dark:border-white'>
          <Link
            href={"/projects"}
            className='hover:text-[#16b8a5] cursor-pointer'>
            Projects
          </Link>
          <Link
            href={"/timeline"}
            className='hover:text-[#16b8a5] cursor-pointer'>
            Employment & Education
          </Link>
          <Link
            href={"/chronicles"}
            className='hover:text-[#16b8a5] cursor-pointer'>
            Coding Chronicles
          </Link>
        </div>

        <div className={theme === "light" ? "text-black" : ""}>
          <Button
            className={
              "hover:text-[#16b8a5] " +
              (theme === "dark"
                ? "  bg-[#252529]"
                : "  shadow-lg hover:bg-gray-100 border-1")
            }
            onClick={() => toggleTheme()}>
            {theme === "light" ? (
              <SunIcon className='text-black hover:text-[#16b8a5]' />
            ) : (
              <MoonIcon />
            )}
          </Button>
        </div>
      </div>
      <div className='md:hidden mt-2 flex space-x-3 justify-between items-center'>
        {currentPage !== "/" && (
          <Link href={"/"} className=' cursor-pointer'>
            <Image
              src='/kaustubh.jpg'
              width={"25"}
              height={"25"}
              alt='profilePic'
              className='rounded-full h-16 w-16'
              objectFit='cover'
              style={{
                objectFit: "cover",
              }}
            />
          </Link>
        )}
        <div
          className={`float-right flex flex-row-reverse space-x-2 ${
            currentPage !== "/" ? "" : "w-full"
          }`}>
          <Menu>
            <MenuButton
              className='dark:text-white rounded-full ml-2'
              px={4}
              py={2}
              transition='all 0.2s'
              borderRadius='md'
              borderWidth='1px'
              _hover={theme === "dark" ? { bg: "gray.400" } : { bg: "#ECEFF4" }}
              _expanded={
                theme === "dark" ? { bg: "gray.400" } : { bg: "white" }
              }>
              Menu <ChevronDownIcon />
            </MenuButton>
            <MenuList className='bg-[#ECEFF4]'>
              {/* <MenuItem command='⌘T'>New Tab</MenuItem>
            <MenuItem command='⌘N'>New Window</MenuItem>
            <MenuItem command='⌘⇧N'>Open Closed Tab</MenuItem>
          <MenuItem command='⌘O'>Open File...</MenuItem> */}

              <MenuItem
                onClick={() => router.push("/projects")}
                className='hover:text-[#16b8a5] cursor-pointer'>
                Projects
              </MenuItem>
              <MenuItem
                onClick={() => router.push("/timeline")}
                className='hover:text-[#16b8a5] cursor-pointer'>
                Employment & Education
              </MenuItem>
              <MenuItem
                onClick={() => router.push("/chronicles")}
                className='hover:text-[#16b8a5] cursor-pointer'>
                Coding Chronicles
              </MenuItem>
            </MenuList>
          </Menu>

          <Button
            className={
              "hover:text-[#16b8a5] " +
              (theme === "light"
                ? "text-black shadow-lg hover:bg-gray-100 border-1"
                : "  bg-[#252529]")
            }
            onClick={() => toggleTheme()}>
            {theme === "light" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
