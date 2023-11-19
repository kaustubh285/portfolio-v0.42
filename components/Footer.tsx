import React from "react";

const Footer = () => {
  return (
    <div className='flex-col space-y-5 md:space-y-2 md:flex-row flex justify-between items-center dark:text-white'>
      <div className='flex space-x-3 items-center justify-around'>
        <div className='hover:text-[#16b8a5] cursor-pointer'>Projects</div>
        <div className='hover:text-[#16b8a5] cursor-pointer'>Random</div>
        <div className='hover:text-[#16b8a5] cursor-pointer'>Writing</div>
        <div className='hover:text-[#16b8a5] cursor-pointer'>Interviews</div>
      </div>

      <div>©2023 Kaustubh Deshpande</div>
    </div>
  );
};

export default Footer;
