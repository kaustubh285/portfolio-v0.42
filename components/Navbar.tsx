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

type Props = {
  toggleTheme: Function;
  theme: string;
};

const Navbar = ({ toggleTheme, theme }: Props) => {
  return (
    <>
      <div className=' hidden md:flex justify-between items-center'>
        <div className='pr-8'></div>
        <div className='flex justify-between items-center space-x-8 px-7 py-3 rounded-full text-sm shadow-md dark:bg-[#252529] dark:text-white dark:border-lg dark:border-white'>
          <div className='hover:text-[#16b8a5] cursor-pointer'>Projects</div>
          <div className='hover:text-[#16b8a5] cursor-pointer'>Random</div>
          <div className='hover:text-[#16b8a5] cursor-pointer'>Writing</div>
          <div className='hover:text-[#16b8a5] cursor-pointer'>Interviews</div>
        </div>

        <div className={theme === "light" ? "text-black" : ""}>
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
      <div className='md:hidden mt-2 flex space-x-3 justify-between items-center'>
        <Menu>
          <MenuButton
            className='dark:text-white rounded-full'
            px={4}
            py={2}
            transition='all 0.2s'
            borderRadius='md'
            borderWidth='1px'
            _hover={theme === "dark" ? { bg: "gray.400" } : { bg: "#ECEFF4" }}
            _expanded={theme === "dark" ? { bg: "gray.400" } : { bg: "white" }}>
            Menu <ChevronDownIcon />
          </MenuButton>
          <MenuList className='bg-[#ECEFF4]'>
            {/* <MenuItem command='⌘T'>New Tab</MenuItem>
            <MenuItem command='⌘N'>New Window</MenuItem>
            <MenuItem command='⌘⇧N'>Open Closed Tab</MenuItem>
            <MenuItem command='⌘O'>Open File...</MenuItem> */}

            <MenuItem className='hover:text-[#16b8a5] cursor-pointer'>
              Projects
            </MenuItem>
            <MenuItem className='hover:text-[#16b8a5] cursor-pointer'>
              Random
            </MenuItem>
            <MenuItem className='hover:text-[#16b8a5] cursor-pointer'>
              Writing
            </MenuItem>
            <MenuItem className='hover:text-[#16b8a5] cursor-pointer'>
              Interviews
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
    </>
  );
};

export default Navbar;
