"use client";
import {
	ChevronDownIcon,
	HamburgerIcon,
} from "@chakra-ui/icons";
import {
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

import { useEffect } from "react";
import NavUnderline from "./NavUnderline";

const Navbar = () => {
	const router = useRouter();
	const currentPage = usePathname();

	useEffect(() => {
		if (typeof window !== "undefined") {
			document?.documentElement?.classList.add("dark");
		}
	}, []);

	return (
		<>
			<div className=' hidden md:flex justify-between items-center'>
				<div className='pr-8'></div>
				<div className='flex justify-between items-center space-x-8 px-7  rounded-full text-sm shadow-md dark:bg-[#252529] dark:text-white dark:border-lg dark:border-white'>
					<Link
						href={"/"}
						className={`hover:text-[#3da8ff] cursor-pointer py-3 ${currentPage === "/" && " relative text-[#3da8ff]"
							}`}>
						Home
						{currentPage === "/" && <NavUnderline />}
					</Link>
					<Link
						href={"/projects"}
						className={`hover:text-[#3da8ff] cursor-pointer py-3 ${currentPage === "/projects" && " relative text-[#3da8ff]"
							}`}>
						Projects
						{currentPage === "/projects" && <NavUnderline />}
					</Link>
					<Link
						href={"/timeline"}
						className={`hover:text-[#3da8ff] cursor-pointer py-3 ${currentPage === "/timeline" && " relative text-[#3da8ff]"
							}`}>
						Employment & Education
						{currentPage === "/timeline" && <NavUnderline />}
					</Link>
					<Link
						href={"/chronicles"}
						className={`hover:text-[#3da8ff] cursor-pointer py-3 ${currentPage === "/chronicles" && " relative text-[#3da8ff]"
							}`}>
						Coding Chronicles
						{currentPage === "/chronicles" && <NavUnderline />}
					</Link>
				</div>
				<div></div>
			</div>
			<div className='md:hidden mt-2 flex space-x-3 justify-between items-center'>
				<div className={`float-right flex flex-row-reverse space-x-2 w-full`}>
					<Menu>
						<MenuButton
							className='dark:text-white rounded-full ml-2'
							px={4}
							py={2}
							transition='all 0.2s'
							borderRadius='md'
							borderWidth='1px'
							_hover={{ bg: "gray.400" }}
							_expanded={{ bg: "gray.400" }}>
							Menu <ChevronDownIcon />
						</MenuButton>
						<MenuList className='bg-[#0c2233] text-white'>
							<MenuItem
								onClick={() => router.push("/")}
								className='hover:text-[#3da8ff] cursor-pointer'>
								Home
							</MenuItem>
							<MenuItem
								onClick={() => router.push("/projects")}
								className='hover:text-[#3da8ff] cursor-pointer'>
								Projects
							</MenuItem>
							<MenuItem
								onClick={() => router.push("/timeline")}
								className='hover:text-[#3da8ff] cursor-pointer'>
								Employment & Education
							</MenuItem>
							<MenuItem
								onClick={() => router.push("/chronicles")}
								className='hover:text-[#3da8ff] cursor-pointer'>
								Coding Chronicles
							</MenuItem>
						</MenuList>
					</Menu>
				</div>
			</div>
		</>
	);
};

export default Navbar;
